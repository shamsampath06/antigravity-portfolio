import React from 'react';
import { X, Github, ExternalLink, Calendar, Code, CheckCircle2 } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-300">

                {/* Header Image Area (Abstract or Placeholder) */}
                <div className="h-48 bg-gradient-to-r from-neutral-800 to-neutral-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent"></div>

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-md z-10"
                    >
                        <X size={20} />
                    </button>

                    <div className="absolute bottom-6 left-8">
                        <h2 className="text-3xl font-bold text-white mb-2">{project.title}</h2>
                        <div className="flex flex-wrap gap-2">
                            {project.tags.map(tag => (
                                <span key={tag} className="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="p-8 overflow-y-auto custom-scrollbar">
                    <div className="grid md:grid-cols-3 gap-8">

                        {/* Main Info */}
                        <div className="md:col-span-2 space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                    <CheckCircle2 size={18} className="text-emerald-500" /> Project Overview
                                </h3>
                                <p className="text-neutral-400 leading-relaxed">
                                    {project.desc}
                                    {/* Append extended text simulation since we don't have separate longDesc data yet */}
                                    <br /><br />
                                    This project was designed to solve real-world problems using advanced {project.tags[0]} techniques.
                                    It involves data preprocessing, model training, and deployment, ensuring high accuracy and reliability.
                                    The solution is scalable and follows best practices in software engineering and data science.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                    <Code size={18} className="text-emerald-500" /> Key Features
                                </h3>
                                <ul className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        "High Accuracy Model",
                                        "Real-time Processing",
                                        "Interactive Dashboard",
                                        "Scalable Architecture",
                                        "Data Visualization",
                                        "Automated Pipeline"
                                    ].map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-neutral-400">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Sidebar Details */}
                        <div className="space-y-6">
                            <div className="p-5 rounded-xl bg-white/[0.03] border border-neutral-800">
                                <h4 className="text-sm font-bold text-neutral-300 uppercase tracking-wider mb-4">Project Details</h4>

                                <div className="space-y-4">
                                    <div>
                                        <div className="text-xs text-neutral-500 mb-1">Tech Stack</div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {project.tags.map(tag => (
                                                <span key={tag} className="text-xs text-neutral-300 bg-neutral-800 px-2 py-1 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="text-xs text-neutral-500 mb-1">Timeline</div>
                                        <div className="flex items-center gap-2 text-sm text-neutral-300">
                                            <Calendar size={14} className="text-emerald-500" />
                                            2024 - Present
                                        </div>
                                    </div>
                                </div>

                                <div className="h-px bg-neutral-800 my-5"></div>

                                <div className="space-y-3">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-colors text-sm"
                                    >
                                        <Github size={16} /> View Code
                                    </a>
                                    <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-medium transition-colors text-sm border border-neutral-700">
                                        <ExternalLink size={16} /> Live Demo
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProjectModal;
