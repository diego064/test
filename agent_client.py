import sys
import anthropic

client = anthropic.Anthropic()

try:
    session = client.beta.sessions.create(
        agent={"type": "agent", "id": "agent_011CZtkub93328D7NgdG4wUm"},
        environment_id="env_01XXnB6w2BNkv1W5xZbBZNKG",
        betas=["managed-agents-2026-04-01"],
    )
except anthropic.APIError as e:
    print(f"Failed to create session: {e}", file=sys.stderr)
    sys.exit(1)

print(f"Session: {session.id}", file=sys.stderr)

try:
    with client.beta.sessions.events.stream(
        session_id=session.id,
        betas=["managed-agents-2026-04-01"],
    ) as stream:
        client.beta.sessions.events.send(
            session_id=session.id,
            events=[
                {
                    "type": "user.message",
                    "content": [{"type": "text", "text": "Research 496 S Hunt Club, Apopka, FL 32703 — run all 12 phases and deliver the development budget workbook."}],
                },
            ],
            betas=["managed-agents-2026-04-01"],
        )

        for event in stream:
            if event.type == "agent.message":
                for block in event.content:
                    print(block.text, end="", flush=True)
            elif event.type == "agent.tool_use":
                print(f"\n[Using tool: {event.name}]", flush=True)
            elif event.type == "session.status_idle":
                print("\n\nAgent finished.")
                break
except anthropic.APIError as e:
    print(f"\nAPI error: {e}", file=sys.stderr)
    sys.exit(1)
except KeyboardInterrupt:
    print("\nInterrupted.", file=sys.stderr)
    sys.exit(0)
