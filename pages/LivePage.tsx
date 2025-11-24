import React, { useState, useEffect } from 'react';
import Section from '../components/Section';
import ContactForm from '../components/ContactForm';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';
import Loader from '../components/Loader';
import ErrorDisplay from '../components/ErrorDisplay';
import { getLivePageContent } from '../services/cmsService';
import { ALAIZ_DATA } from '../constants';

type LivePageContent = typeof ALAIZ_DATA.livePageContent;

const LivePage: React.FC = () => {
    const [content, setContent] = useState<LivePageContent | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                setLoading(true);
                const pageContent = await getLivePageContent();
                setContent(pageContent);
            } catch (err) {
                setError("Impossible de charger le contenu de la page.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchContent();
    }, []);

    return (
        <>
            <MetaTags
                title="Prestations Live"
                description="Découvrez nos offres de prestations live : concerts, showcases, événements privés. Réservez nos artistes pour un moment inoubliable."
                keywords="prestations live, concerts, booking, événements, musique live, showcase"
            />
            {loading && <div className="min-h-screen pt-32"><Loader /></div>}
            {error && <div className="min-h-screen pt-32"><ErrorDisplay message={error} /></div>}

            {content && (
                <>
                    <div className="pt-32 pb-16 bg-alaiz-gray/50">
                        <div className="container mx-auto px-6">
                            <div className="mb-4"><BackButton /></div>
                            <div className="text-center">
                                <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">{content.headline}</h1>
                                <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">{content.intro}</p>
                            </div>
                        </div>
                    </div>

                    <Section
                        title="Galerie Vidéo"
                        subtitle="Plongez dans l'ambiance de nos performances live."
                    >
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                            {content.videos.map((video) => (
                                <div key={video.youtubeId} className="bg-alaiz-gray p-4 rounded-lg border border-alaiz-gold/10">
                                    <div className="aspect-video w-full overflow-hidden rounded-md shadow-lg">
                                        <iframe
                                            className="w-full h-full"
                                            src={`https://www.youtube.com/embed/${video.youtubeId}`}
                                            title={video.title}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                            loading="lazy"
                                        ></iframe>
                                    </div>
                                    <h3 className="mt-4 font-bold text-alaiz-gold-light text-lg">{video.title}</h3>
                                    <p className="text-sm text-alaiz-cream/70 mt-1">{video.description}</p>
                                </div>
                            ))}
                        </div>
                    </Section>

                    <div className="bg-alaiz-dark">
                        <Section
                            title="Réservez nos Artistes"
                            subtitle={content.bookingIntro}
                        >
                            <div className="max-w-2xl mx-auto bg-alaiz-gray p-8 rounded-lg border border-alaiz-gold/20">
                                <ContactForm />
                            </div>
                        </Section>
                    </div>
                </>
            )}
        </>
    );
};

export default LivePage;
