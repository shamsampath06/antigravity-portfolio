import React from 'react';
import { X, Github, ExternalLink, Calendar, Code, CheckCircle2, Tag, Zap } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    const categoryGradients = {
        'NLP/AI': 'from-violet-900/40 to-purple-900/20',
        'Computer Vision': 'from-cyan-900/40 to-blue-900/20',
        'Healthcare AI': 'from-rose-900/40 to-pink-900/20',
        'Data Science': 'from-emerald-900/40 to-teal-900/20',
        'Data Analytics': 'from-amber-900/40 to-orange-900/20',
        'Web Dev': 'from-indigo-900/40 to-blue-900/20',
    };

    const headerGradient = categoryGradients[project.category] || 'from-neutral-800 to-neutral-900';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>

            <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-300">

                {/* Header */}
                <div className={`h-52 bg-gradient-to-br ${headerGradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.05),transparent_70%)]"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent"></div>

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors backdrop-blur-md z-10"
                    >
                        <X size={18} />
                    </button>

                    {/* Status badge */}
                    <div className="absolute top-4 left-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${project.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-neutral-700/50 text-neutral-400 border border-neutral-700'}`}>
                            {project.status}
                        </span>
                    </div>

                    <div className="absolute bottom-6 left-8 right-16">
                        <div className="text-xs text-neutral-400 mb-2 uppercase tracking-widest">{project.category}</div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">{project.title}</h2>
                        <div className="flex flex-wrap gap-2">
                            {project.tags.map(tag => (
                                <span key={tag} className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-white/10 text-white/70 border border-white/10">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar flex-1">
                    <div className="grid md:grid-cols-3 gap-8">

                        {/* Main Info */}
                        <div className="md:col-span-2 space-y-8">
                            {/* Overview */}
                            <div>
                                <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-emerald-500" /> Project Overview
                                </h3>
                                <p className="text-neutral-400 leading-relaxed text-sm">
                                    {project.longDesc || project.desc}
                                </p>
                            </div>

                            {/* Key Features */}
                            {project.features && (
                                <div>
                                    <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
                                        <Zap size={16} className="text-emerald-500" /> Key Features
                                    </h3>
                                    <ul className="grid sm:grid-cols-2 gap-3">
                                        {project.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-400 p-3 rounded-lg bg-white/[0.03] border border-neutral-800">
                                                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Tech Stack details */}
                            <div>
                                <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
                                    <Code size={16} className="text-emerald-500" /> Tech Stack
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] text-neutral-300 border border-neutral-800 hover:border-emerald-500/30 hover:text-emerald-400 transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-5">
                            <div className="p-5 rounded-xl bg-white/[0.03] border border-neutral-800">
                                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-4">Project Info</h4>

                                <div className="space-y-4">
                                    <div>
                                        <div className="text-xs text-neutral-600 mb-1">Category</div>
                                        <div className="text-sm text-neutral-300 font-medium">{project.category}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-neutral-600 mb-1">Status</div>
                                        <div className={`text-sm font-medium ${project.status === 'Active' ? 'text-emerald-400' : 'text-neutral-400'}`}>{project.status}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-neutral-600 mb-1">Timeline</div>
                                        <div className="flex items-center gap-2 text-sm text-neutral-300">
                                            <Calendar size={12} className="text-emerald-500" />
                                            2025 – Present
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
                                        <Github size={16} /> View on GitHub
                                    </a>
                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-medium transition-colors text-sm border border-neutral-700"
                                        >
                                            <ExternalLink size={16} /> Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Tags sidebar */}
                            <div className="p-5 rounded-xl bg-white/[0.03] border border-neutral-800">
                                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <Tag size={12} /> Technologies
                                </h4>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs text-neutral-400 bg-neutral-800 px-2 py-1 rounded border border-neutral-700">
                                            {tag}
                                        </span>
                                    ))}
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
