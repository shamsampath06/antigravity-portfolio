import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minus } from 'lucide-react';

const Terminal = () => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState([
        { type: 'system', content: 'Welcome to SS.DEV Terminal v1.0.0' },
        { type: 'system', content: 'Type "help" to see available commands.' },
    ]);
    const inputRef = useRef(null);
    const bottomRef = useRef(null);

    const commands = {
        help: {
            description: 'List available commands',
            action: () => ({ type: 'info', content: 'Available commands: help, whoami, skills, projects, contact, clear' })
        },
        whoami: {
            description: 'Display profile info',
            action: () => ({ type: 'success', content: 'User: SHAM S | Role: AI & Data Science Student | Status: Open to Work' })
        },
        skills: {
            description: 'List technical skills',
            action: () => ({ type: 'info', content: 'Python, Machine Learning, Data Analysis, React, Automation' })
        },
        projects: {
            description: 'List recent projects',
            action: () => ({ type: 'info', content: '1. Emissions Predictor\n2. Object Detection AI\n3. Churn Dashboard' })
        },
        contact: {
            description: 'Display contact info',
            action: () => ({ type: 'info', content: 'Email: shamsampth06@gmail.com | GitHub: github.com/shamsampath06' })
        },
        clear: {
            description: 'Clear terminal',
            action: () => {
                setOutput([]);
                return null; // Special case to clear
            }
        }
    };

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();

            // Add command to history
            const newOutput = [...output, { type: 'command', content: `> ${input}` }];

            if (cmd in commands) {
                const result = commands[cmd].action();
                if (result) newOutput.push(result);
                else return setOutput([]); // Handle clear
            } else if (cmd !== '') {
                newOutput.push({ type: 'error', content: `Command not found: ${cmd}. Type "help" for assistance.` });
            }

            setOutput(newOutput);
            setInput('');
        }
    };

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [output]);

    return (
        <div className="w-full max-w-3xl mx-auto my-12 font-mono text-sm shadow-2xl rounded-lg overflow-hidden border border-neutral-800 bg-[#0c0c0c]">
            {/* Terminal Title Bar */}
            <div className="bg-neutral-900 px-4 py-2 flex items-center justify-between border-b border-neutral-800">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    </div>
                    <div className="ml-3 text-neutral-400 text-xs flex items-center gap-2">
                        <TerminalIcon size={12} />
                        <span>guest@ss-dev: ~</span>
                    </div>
                </div>
            </div>

            {/* Terminal Body */}
            <div
                className="p-4 h-64 overflow-y-auto bg-black/90 text-neutral-300 space-y-2 cursor-text"
                onClick={() => inputRef.current?.focus()}
            >
                {output.map((line, i) => (
                    <div key={i} className={`${line.type === 'error' ? 'text-red-400' :
                            line.type === 'success' ? 'text-emerald-400' :
                                line.type === 'command' ? 'text-neutral-500' : 'text-neutral-300'
                        } whitespace-pre-wrap`}>
                        {line.content}
                    </div>
                ))}

                <div className="flex items-center gap-2 text-emerald-500">
                    <span>➜</span>
                    <span>~</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        className="bg-transparent border-none outline-none text-white w-full font-mono"
                        autoFocus
                    />
                </div>
                <div ref={bottomRef} />
            </div>
        </div>
    );
};

export default Terminal;
