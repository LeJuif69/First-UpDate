import { createClient } from '@supabase/supabase-js';

/**
 * Cette fonction serverless gère la mise à jour des "J'aime" d'un article de blog.
 * Elle est conçue pour être appelée par le client et utilise les clés d'administration Supabase
 * stockées en toute sécurité dans les variables d'environnement du serveur pour effectuer
 * des opérations atomiques sur la base de données, contournant ainsi les politiques RLS (Row Level Security)
 * qui pourraient empêcher les mises à jour directes depuis le client.
 */
export default async function handler(req: any, res: any) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', ['POST']);
        return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
        console.error('Les variables d\'environnement Supabase (URL et SERVICE_KEY) ne sont pas définies sur le serveur.');
        return res.status(500).json({ error: 'Erreur de configuration du serveur.' });
    }

    // Crée un client Supabase avec le rôle de service pour les opérations d'administration
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    const { postId, action } = req.body;

    if (!postId || typeof postId !== 'number' || !action || !['like', 'unlike'].includes(action)) {
        return res.status(400).json({ error: 'Paramètres invalides. "postId" (nombre) et "action" ("like" ou "unlike") sont requis.' });
    }

    try {
        const increment_value = action === 'like' ? 1 : -1;

        // Appel de la fonction RPC (Remote Procedure Call) de la base de données pour une mise à jour atomique
        const { error: rpcError } = await supabaseAdmin.rpc('update_likes', {
            post_id_to_update: postId,
            increment_value: increment_value
        });

        if (rpcError) {
            console.error(`Erreur RPC pour 'update_likes' sur postId ${postId}:`, rpcError);
            throw rpcError;
        }

        // Après la mise à jour, nous récupérons le nouveau nombre de "J'aime" pour le renvoyer au client.
        // C'est plus fiable que de se fier au retour de la fonction RPC, qui pourrait être void.
        const { data: postData, error: fetchError } = await supabaseAdmin
            .from('blog_posts')
            .select('likes')
            .eq('id', postId)
            .single();

        if (fetchError) {
            console.error(`Erreur lors de la récupération du nouveau compte de 'J'aime' pour postId ${postId}:`, fetchError);
            throw fetchError;
        }

        return res.status(200).json({ likes: postData.likes });

    } catch (error: any) {
        console.error('Erreur dans la fonction serverless like-post:', error);
        return res.status(500).json({ error: error.message || 'Échec de la mise à jour des "J\'aime".' });
    }
}
