import json
import os
import anthropic
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, HTMLResponse
from pydantic import BaseModel

AGENT_ID = "agent_011CZtkub93328D7NgdG4wUm"
ENV_ID   = "env_01XXnB6w2BNkv1W5xZbBZNKG"

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Validate API key at startup so the error is obvious
if not os.environ.get("ANTHROPIC_API_KEY"):
    raise RuntimeError(
        "ANTHROPIC_API_KEY is not set. "
        "Run: export ANTHROPIC_API_KEY=sk-ant-..."
    )

client = anthropic.Anthropic()

HTML_PATH = os.path.join(os.path.dirname(__file__), "agent_ui.html")


@app.get("/", response_class=HTMLResponse)
def index():
    with open(HTML_PATH) as f:
        return f.read()


@app.post("/api/session")
def create_session():
    try:
        session = client.beta.sessions.create(
            agent={"type": "agent", "id": AGENT_ID},
            environment_id=ENV_ID,
            betas=["managed-agents-2026-04-01"],
        )
        return {"session_id": session.id}
    except anthropic.APIError as e:
        raise HTTPException(status_code=502, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


class MessageRequest(BaseModel):
    session_id: str
    message: str


@app.post("/api/message")
def send_message(req: MessageRequest):
    def generate():
        try:
            with client.beta.sessions.events.stream(
                session_id=req.session_id,
                betas=["managed-agents-2026-04-01"],
            ) as stream:
                client.beta.sessions.events.send(
                    session_id=req.session_id,
                    events=[{
                        "type": "user.message",
                        "content": [{"type": "text", "text": req.message}],
                    }],
                    betas=["managed-agents-2026-04-01"],
                )
                for event in stream:
                    if event.type == "agent.message":
                        for block in event.content:
                            if block.type == "text":
                                yield f"data: {json.dumps({'type': 'text', 'text': block.text})}\n\n"
                    elif event.type in ("agent.tool_use", "agent.mcp_tool_use"):
                        name = getattr(event, "name", event.type)
                        yield f"data: {json.dumps({'type': 'tool', 'name': name})}\n\n"
                    elif event.type == "agent.custom_tool_use":
                        name = getattr(event, "tool_name", event.type)
                        yield f"data: {json.dumps({'type': 'tool', 'name': name})}\n\n"
                    elif event.type == "session.status_idle":
                        yield f"data: {json.dumps({'type': 'done'})}\n\n"
                        break
                    elif event.type == "session.status_terminated":
                        yield f"data: {json.dumps({'type': 'error', 'message': 'Session terminated'})}\n\n"
                        break
                    elif event.type == "session.error":
                        msg = getattr(event, "message", str(event))
                        yield f"data: {json.dumps({'type': 'error', 'message': msg})}\n\n"
                        break
        except Exception as e:
            yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
