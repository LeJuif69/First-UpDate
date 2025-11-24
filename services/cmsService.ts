import { ALAIZ_DATA } from '../constants';
import type { Artist, Service, BlogPost, Testimonial, AcademyDiscipline, AcademyFormula, Event, PortfolioItem, Creation, NewsItem, Comment } from '../types';
import { supabase, isSupabaseConnected } from './supabaseClient';

// Simulate network delay for non-migrated data
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// --- API Functions ---

export const getLabelInfo = async () => {
    await delay(200);
    return ALAIZ_DATA.labelInfo;
};

export const getHostingInfo = async () => {
    await delay(50);
    return ALAIZ_DATA.hostingInfo;
};

export const getPageSlogans = async () => {
    await delay(50);
    return ALAIZ_DATA.pageSlogans;
};

export const getArtists = async (): Promise<Artist[]> => {
    if (isSupabaseConnected && supabase) {
        const { data, error } = await supabase.from('artists').select('*').order('id');
        if (!error && data) {
            return data.map(artist => ({
                ...artist,
                discography: artist.discography || [],
                videos: artist.videos || [],
                genres: artist.genres || [],
                tags: artist.tags || []
            }));
        }
        if (error) {
            console.warn("Could not fetch artists from Supabase, falling back to local data.", error.message);
        }
    }
    // Fallback
    await delay(300);
    return [...ALAIZ_DATA.artists];
};

export const getArtistById = async (id: number): Promise<Artist | undefined> => {
     if (isSupabaseConnected && supabase) {
        const { data, error } = await supabase.from('artists').select('*').eq('id', id).single();
        if (!error && data) {
            return {
                ...data,
                discography: data.discography || [],
                videos: data.videos || [],
                genres: data.genres || [],
                tags: data.tags || []
            };
        }
        if (error) {
            console.warn(`Could not fetch artist ${id} from Supabase, falling back to local data.`, error.message);
        }
    }
    // Fallback
    await delay(100);
    return ALAIZ_DATA.artists.find(a => a.id === id);
};

export const getBlogPosts = async (): Promise<BlogPost[]> => {
    if (isSupabaseConnected && supabase) {
        const { data, error } = await supabase.from('blog_posts').select('*').eq('status', 'published').order('date', { ascending: false });
        if (error) {
            console.error("Error fetching blog posts:", error);
            throw new Error("Impossible de charger les articles du blog.");
        }
        return data || [];
    }
    // Fallback
    await delay(300);
    const publishedPosts = ALAIZ_DATA.blogPosts.filter(p => p.status === 'published');
    return [...publishedPosts];
};

export const getBlogPostById = async (id: number): Promise<BlogPost | undefined> => {
    if (isSupabaseConnected && supabase) {
        const { data, error } = await supabase.from('blog_posts').select('*').eq('id', id).single();
        if (error || (data && data.status === 'draft')) {
            console.error("Error fetching blog post by id or post is a draft:", error);
            return undefined;
        }
        return data || undefined;
    }
    // Fallback
    await delay(100);
    // The type assertion is safe because we know the structure of our mock data.
    const post = ALAIZ_DATA.blogPosts.find(p => p.id === id);
    return post && post.status === 'published' ? (post as BlogPost) : undefined;
};


export const getServices = async (): Promise<Readonly<Service[]>> => {
    await delay(400);
    return ALAIZ_DATA.services;
};

export const getAcademyData = async (): Promise<Readonly<typeof ALAIZ_DATA.academy>> => {
    await delay(600);
    return ALAIZ_DATA.academy;
};

export const getTestimonials = async (): Promise<Readonly<Testimonial[]>> => {
    await delay(800);
    return ALAIZ_DATA.testimonials;
};

export const getStudentTestimonials = async (): Promise<Readonly<Testimonial[]>> => {
    await delay(500);
    return ALAIZ_DATA.testimonials.filter(t => t.type === 'student');
};


export const getEvents = async (): Promise<Event[]> => {
    await delay(450);
    return ALAIZ_DATA.events.map(e => ({...e}));
};

export const getPortfolio = async (): Promise<Readonly<PortfolioItem[]>> => {
    await delay(650);
    return ALAIZ_DATA.portfolio;
};

export const getPublicCreations = async (): Promise<Readonly<Creation[]>> => {
    await delay(400);
    return ALAIZ_DATA.publicCreations || [];
};

export const getLabelAbout = async () => {
    await delay(100);
    return ALAIZ_DATA.labelAbout;
};

export const getNews = async (): Promise<Readonly<NewsItem[]>> => {
    await delay(250);
    return ALAIZ_DATA.news;
}

export const getPressKit = async () => {
    await delay(100);
    return ALAIZ_DATA.pressKit;
};

export const getBookingBlock = async () => {
    await delay(100);
    return ALAIZ_DATA.bookingBlock;
};

export const getLivePageContent = async () => {
    await delay(100);
    return ALAIZ_DATA.livePageContent;
};

// --- Comment Functions with Supabase ---
export const getCommentsByPostId = async (postId: number): Promise<Comment[]> => {
    if (isSupabaseConnected && supabase) {
        const { data, error } = await supabase
            .from('comments')
            .select('*')
            .eq('post_id', postId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Error fetching comments:", error);
            return [];
        }
        return data;
    }
    // Fallback
    await delay(200);
    return [];
};

export const addComment = async (postId: number, authorName: string, content: string): Promise<Comment> => {
    if (isSupabaseConnected && supabase) {
        const { data, error } = await supabase
            .from('comments')
            .insert({ post_id: postId, author_name: authorName, content })
            .select()
            .single();

        if (error) {
            console.error("Error adding comment:", error);
            throw new Error("Impossible d'ajouter le commentaire.");
        }
        return data;
    }
    // Fallback: Return a simulated object for optimistic UI update, but don't persist it.
    await delay(200);
    console.log("Fallback: Simulating adding comment", { postId, authorName, content });
    const newComment: Comment = {
        id: Date.now(),
        post_id: postId,
        author_name: authorName,
        content,
        created_at: new Date().toISOString(),
    };
    return newComment;
};

// --- Like Function with Supabase ---
export const updatePostLikes = async (postId: number, action: 'like' | 'unlike'): Promise<number> => {
     // Si Supabase est configuré, nous appelons notre propre endpoint d'API serverless.
     // Cet endpoint peut utiliser des privilèges d'administrateur pour mettre à jour la base de données
     // de manière sécurisée, ce qui résout les problèmes potentiels de permissions (RLS).
     if (isSupabaseConnected) {
        try {
            const response = await fetch('/api/like-post', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ postId, action }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "La réponse du serveur pour l'action 'J'aime' était invalide.");
            }

            const data = await response.json();
            return data.likes;

        } catch (error) {
            console.error("Erreur lors de l'appel à l'API /api/like-post:", error);
            // On propage l'erreur pour que le contexte puisse annuler la mise à jour optimiste.
            throw new Error("L'action 'J'aime' a échoué.");
        }
    }

    // Logique de fallback si Supabase n'est pas connecté du tout.
    await delay(50);
    console.warn("Impossible de mettre à jour les 'J'aime' en mode fallback.");
    throw new Error("L'action 'J'aime' est indisponible en mode hors ligne.");
};
