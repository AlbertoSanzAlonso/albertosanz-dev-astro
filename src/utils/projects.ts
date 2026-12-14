import { projects as fallbackProjects, type Project } from '../config/projects';

export type ApiFeature = {
    title: string;
    description: string;
};

export type ApiProject = {
    id: string;
    title: string;
    slug: string;
    description: string;
    category: 'frontend' | 'backend' | 'fullstack';
    imageUrl: string | null;
    demoUrl: string | null;
    githubUrl: string | null;
    keyFeatures?: ApiFeature[];
    techStack?: string[];
    engineeringHighlights?: ApiFeature[];
    published: boolean;
    sortOrder: number;
};

export const ADMIN_URL = 'https://admin.albertosanz.dev';

const CATEGORY_MAP: Record<ApiProject['category'], Project['category']> = {
    frontend: 'Frontend',
    backend: 'Backend',
    fullstack: 'Full Stack',
};

function buildDetailsHtml(p: ApiProject, isEs: boolean): string {
    const keyFeatures = p.keyFeatures || [];
    const engineeringHighlights = p.engineeringHighlights || [];
    const techStack = p.techStack || [];

    const kfTitle = isEs ? 'Funcionalidades Clave' : 'Key Features';
    const engTitle = isEs ? 'Aspectos Destacados de Ingeniería' : 'Engineering Highlights';

    return `
        <div class="space-y-6">
            <p class="text-lg leading-relaxed">${p.description}</p>
            ${
                keyFeatures.length > 0
                    ? `<div>
                        <h4 class="text-xl font-bold mb-2 text-primary">${kfTitle}</h4>
                        <ul class="list-disc pl-5 space-y-2">
                            ${keyFeatures
                                .map((f) => `<li><strong>${f.title}:</strong> ${f.description}</li>`)
                                .join('')}
                        </ul>
                    </div>`
                    : ''
            }
            ${
                techStack.length > 0
                    ? `<div>
                        <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                        <div class="flex flex-wrap gap-2">
                            ${techStack
                                .map(
                                    (t) =>
                                        `<span class="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/20">${t}</span>`
                                )
                                .join('')}
                        </div>
                    </div>`
                    : ''
            }
            ${
                engineeringHighlights.length > 0
                    ? `<div class="bg-surface-opt p-4 rounded-lg border border-border">
                        <h4 class="text-lg font-bold mb-2 text-accent">${engTitle}</h4>
                        <ul class="list-disc pl-5 space-y-2 text-sm">
                            ${engineeringHighlights
                                .map((h) => `<li><strong>${h.title}:</strong> ${h.description}</li>`)
                                .join('')}
                        </ul>
                    </div>`
                    : ''
            }
        </div>
    `;
}

function mapApiProject(p: ApiProject, existingFallback?: Project): Project {
    const rawImage = p.imageUrl || '/projects/code_placeholder.webp';
    const image = rawImage.startsWith('/api/') ? `${ADMIN_URL}${rawImage}` : rawImage;
    const category = CATEGORY_MAP[p.category] || 'Full Stack';

    return {
        id: existingFallback ? existingFallback.id : p.id,
        title: existingFallback?.title || p.title,
        titleEs: existingFallback?.titleEs || p.title,
        description: existingFallback?.description || p.description,
        descriptionEs: p.description,
        technologies: p.techStack && p.techStack.length > 0 ? p.techStack : existingFallback?.technologies || [],
        image,
        demoUrl: p.demoUrl || existingFallback?.demoUrl || '#',
        githubUrl: p.githubUrl || existingFallback?.githubUrl || '#',
        category,
        details: existingFallback?.details || buildDetailsHtml(p, false),
        detailsEs: existingFallback?.detailsEs || buildDetailsHtml(p, true),
    };
}

export function mergeApiProjects(
    apiItems: ApiProject[],
    fallbacks: Project[] = fallbackProjects
): Project[] {
    const matchedFallbacks = new Set<Project>();
    const mapped = apiItems.map((apiItem) => {
        const fallback = fallbacks.find(
            (fb) =>
                fb.title.toLowerCase() === apiItem.title.toLowerCase() ||
                fb.titleEs.toLowerCase() === apiItem.title.toLowerCase() ||
                (apiItem.slug && fb.demoUrl?.includes(apiItem.slug))
        );
        if (fallback) matchedFallbacks.add(fallback);
        return mapApiProject(apiItem, fallback);
    });

    const localOnlyProjects = fallbacks.filter((fb) => !matchedFallbacks.has(fb));
    return [...mapped, ...localOnlyProjects];
}

export async function fetchLiveProjects(
    fallbacks: Project[] = fallbackProjects,
    timeoutMs = 4000
): Promise<Project[]> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const res = await fetch(`${ADMIN_URL}/api/projects?published=1`, {
            signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const apiItems: ApiProject[] = await res.json();
        if (!Array.isArray(apiItems) || apiItems.length === 0) {
            return fallbacks;
        }
        return mergeApiProjects(apiItems, fallbacks);
    } catch {
        return fallbacks;
    } finally {
        clearTimeout(timer);
    }
}
