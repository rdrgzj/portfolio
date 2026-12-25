import { useState, useRef, useEffect } from "react";
import type { SubmitEvent } from "react";

type TerminalEntry = {
    command: string;
    output: string;
};

const commands: Record<string, string> = {
    "who-am-i": `Jana Rodriguez
BS Computer Science
University of the Philippines Diliman`,

    interests: `Coffee
Automation
Reading`,

    learning: `Backend Development
Database Management`,

    "beyond-code": `Organization Officer
Project Management
Event Logistics`,

    help: `Available commands: 
who-am-i — about me
interests — current interests
learning — currently learning
beyond-code — what i do outside dev`
};

export default function Terminal() {
    const [input, setInput] = useState("");

    const [history, setHistory] = useState<TerminalEntry[]>([
        {
            command: "who-am-i",
            output: commands["who-am-i"],
        },
    ]);

    const terminalRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    function executeCommand(value: string) {
        const command = value.trim().toLowerCase();

        if (!command) {
            return;
        } 
        if (command === "clear") {
            setHistory([]);
        } else {
            const output = Object.hasOwn(commands, command) ? commands[command] : `Command not found: ${command}. Type 'help'.`;

            setHistory((prev) => [
                ...prev,
                { command, output },
            ]);
        }
        setInput("");
        inputRef.current?.focus();
    }

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) { 
        e.preventDefault();
        executeCommand(input);
    }

    useEffect(() => {
        const terminal = terminalRef.current;

        if (terminal) {
            terminal.scrollTop = terminal.scrollHeight;
        }
    }, [history]);

    return (
        <div className="w-full overflow-hidden rounded-lg border border-neutral-800 bg-black font-mono text-sm">
            <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900 px-4 py-3">
                <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
                </div>

                <span className="text-neutral-400">
                about — terminal
                </span>

                <span className="w-12" />
            </div>

            <div
                ref={terminalRef}
                className="h-80 overflow-y-auto p-5 text-neutral-300"
            >
                <p className="mb-5 text-neutral-500">
                Welcome! Type 'help' to explore.
                </p>

                {history.map((entry, index) => (
                <div key={index} className="mb-5">
                    <div className="break-all">
                    <span className="text-green-400">
                        visitor@portfolio
                    </span>
                    <span className="text-white">
                        :~$ {entry.command}
                    </span>
                    </div>

                    <pre className="mt-2 whitespace-pre-wrap break-words leading-relaxed">
                    {entry.output}
                    </pre>
                </div>
                ))}

                <form
                onSubmit={handleSubmit}
                className="flex flex-wrap items-center gap-2"
                >
                <span className="text-green-400">
                    visitor@portfolio:~$
                </span>

                <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="min-w-20 flex-1 bg-transparent text-white caret-green-400 outline-none focus-visible:ring-1 focus-visible:ring-green-400"
                    autoComplete="off"
                    spellCheck={false}
                    aria-label="Terminal command"
                />
                </form>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-neutral-800 p-4">
                {["who-am-i", "interests", "learning", "beyond-code", "help", "clear"].map(
                (command) => (
                    <button
                    key={command}
                    onClick={() => executeCommand(command)}
                    className="border border-neutral-700 px-3 py-1 text-xs text-neutral-400 transition-colors hover:border-green-400 hover:text-green-400"
                    >
                    {command}
                    </button>
                )
                )}
            </div>
        </div>
    );
}