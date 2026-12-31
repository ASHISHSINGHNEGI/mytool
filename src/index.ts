#!/usr/bin/env node

const VERSION = "1.0.0";

function printHelp(): void {
  console.log(`mytool ${VERSION}

Usage:
  mytool <name> [--shout]
  mytool --help
  mytool --version`);
}

function main(argv: string[]): void {
  const args = argv.slice(2);

  if (args.includes("--help") || args.includes("-h")) {
    printHelp();
    return;
  }
  if (args.includes("--version") || args.includes("-v")) {
    console.log(VERSION);
    return;
  }

  const shout = args.includes("--shout");
  const name = args.find((a) => !a.startsWith("-"));

  if (!name) {
    printHelp();
    process.exitCode = 1;
    return;
  }

  const message = `Hello, ${name}!`;
  console.log(shout ? message.toUpperCase() : message);
}

main(process.argv);
