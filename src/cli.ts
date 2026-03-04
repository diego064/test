#!/usr/bin/env node
import { Command } from "commander";
import { addMarketplace } from "./marketplace";
import { installPlugin } from "./installer";
import { listInstalledPlugins, listMarketplaceSources } from "./registry";

const program = new Command();

program
  .name("claude plugin")
  .description("Claude Code plugin marketplace CLI")
  .version("1.0.0");

// claude plugin marketplace <subcommand>
const marketplace = program.command("marketplace").description("Manage plugin marketplaces");

marketplace
  .command("add <ref>")
  .description("Add a plugin marketplace source (e.g. anthropics/financial-services-plugins)")
  .action((ref: string) => {
    try {
      const source = addMarketplace(ref);
      console.log(`✓ Added marketplace: ${source.name}`);
      console.log(`  URL    : ${source.url}`);
      console.log(`  Plugins: ${source.plugins.join(", ")}`);
    } catch (err) {
      console.error(`Error: ${String(err)}`);
      process.exit(1);
    }
  });

marketplace
  .command("list")
  .description("List configured marketplace sources")
  .action(() => {
    const sources = listMarketplaceSources();
    if (sources.length === 0) {
      console.log("No marketplaces configured. Add one with: claude plugin marketplace add <owner/repo>");
      return;
    }
    console.log("Configured marketplaces:");
    for (const s of sources) {
      console.log(`  ${s.name} (${s.url})`);
      console.log(`    Plugins: ${s.plugins.join(", ")}`);
    }
  });

// claude plugin install <plugin@marketplace>
program
  .command("install <ref>")
  .description("Install a plugin from a marketplace (e.g. financial-analysis@financial-services-plugins)")
  .action((ref: string) => {
    try {
      const result = installPlugin(ref);

      if (result.errors.length > 0) {
        for (const err of result.errors) {
          console.error(`Error: ${err}`);
        }
        process.exit(1);
      }

      if (result.installed.length === 0 && result.skipped.length > 0) {
        console.log(`Plugin already installed: ${result.skipped.join(", ")}`);
        return;
      }

      for (const name of result.installed) {
        console.log(`✓ Installed: ${name}`);
      }
      if (result.skipped.length > 0) {
        console.log(`  Already installed (skipped): ${result.skipped.join(", ")}`);
      }
    } catch (err) {
      console.error(`Error: ${String(err)}`);
      process.exit(1);
    }
  });

// claude plugin list
program
  .command("list")
  .description("List installed plugins")
  .action(() => {
    const plugins = listInstalledPlugins();
    if (plugins.length === 0) {
      console.log("No plugins installed.");
      return;
    }
    console.log("Installed plugins:");
    for (const p of plugins) {
      console.log(`  ${p.name}@${p.version}  (from ${p.marketplace}, installed ${p.installedAt})`);
    }
  });

program.parse(process.argv);
