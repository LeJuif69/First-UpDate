import React, { useState, useEffect } from 'react';
import { getLabelInfo } from '../services/cmsService';
import MetaTags from '../components/MetaTags';
import Loader from '../components/Loader';
import ErrorDisplay from '../components/ErrorDisplay';
import BackButton from '../components/BackButton';
import { ALAIZ_DATA } from '../constants';
import { Link } from 'react-router-dom';

// NOTE: This page fetches data from `cmsService`. The specific data required for
// this page (label info) is sourced from local constants and does not depend on
// the Supabase connection, making it inherently resilient.

type LabelInfo = typeof ALAIZ_DATA.labelInfo;

const PrivacyPolicyPage: React.FC = () => {
    const [labelInfo, setLabelInfo] = useState<LabelInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const info = await getLabelInfo();
                setLabelInfo(info);
            } catch (err) {
                setError("Impossible de charger les informations.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const PolicySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
        <section className="mb-8">
            <h2 className="text-3xl font-playfair font-bold text-alaiz-gold-light mb-4">{title}</h2>
            <div className="space-y-4 text-alaiz-cream/90 leading-relaxed text-lg">{children}</div>
        </section>
    );

    return (
        <>
            <MetaTags title="Politique de Confidentialité" description="Consultez la politique de confidentialité du site A Laiz Prod." />
            <div className="pt-32 pb-16">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="mb-8"><BackButton /></div>
                    <header className="text-center mb-12">
                        <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">Politique de Confidentialité</h1>
                        <p className="mt-4 text-alaiz-cream/70">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
                    </header>

                    {loading && <Loader />}
                    {error && <ErrorDisplay message={error} />}

                    {labelInfo && (
                        <div className="bg-alaiz-gray p-8 md:p-12 rounded-lg border border-alaiz-gold/20">
                            <PolicySection title="Introduction">
                                <p>
                                    A Laiz Prod ({labelInfo.name}) accorde une grande importance à la protection de votre vie privée. Cette politique de confidentialité a pour but de vous informer sur la manière dont nous collectons, utilisons et protégeons les données personnelles que vous nous fournissez via notre site web <a href={labelInfo.website} className="text-alaiz-gold hover:underline">{labelInfo.website}</a>.
                                </p>
                            </PolicySection>

                            <PolicySection title="1. Données collectées">
                                <p>Nous collectons différentes catégories de données pour diverses finalités :</p>
                                <ul className="list-disc list-inside space-y-2 pl-4">
                                    <li><strong>Données d'identification :</strong> Lorsque vous créez un compte ou utilisez notre formulaire de contact, nous collectons votre nom et votre adresse e-mail.</li>
                                    <li><strong>Données de connexion :</strong> Nous collectons des informations techniques telles que votre adresse IP (utilisée uniquement pour la détection de votre pays afin d'afficher la devise appropriée et non stockée), le type de navigateur et les pages visitées à des fins d'analyse et d'amélioration du site.</li>
                                    <li><strong>Données de création :</strong> Les prompts et les musiques que vous générez avec l'outil Gombiste IA sont sauvegardés sur votre profil si vous êtes connecté.</li>
                                </ul>
                            </PolicySection>

                            <PolicySection title="2. Finalité du traitement des données">
                                <p>Vos données personnelles sont utilisées pour les raisons suivantes :</p>
                                <ul className="list-disc list-inside space-y-2 pl-4">
                                    <li>Fournir et gérer votre accès à nos services (compte utilisateur, inscription aux cours).</li>
                                    <li>Répondre à vos demandes via le formulaire de contact.</li>
                                    <li>Améliorer la fonctionnalité et la performance de notre site web.</li>
                                    <li>Vous envoyer des notifications relatives à nos activités (nouveaux articles, événements), uniquement si vous y avez consenti dans vos préférences de profil.</li>
                                    <li>Personnaliser votre expérience sur le site, par exemple en vous proposant des contenus susceptibles de vous intéresser.</li>
                                </ul>
                            </PolicySection>

                            <PolicySection title="3. Partage des données et Tiers">
                                <p>Nous ne vendons ni ne louons vos données personnelles. Celles-ci peuvent être partagées avec des tiers uniquement dans les cas suivants :</p>
                                <ul className="list-disc list-inside space-y-2 pl-4">
                                    <li><strong>Fournisseurs de services :</strong> Nous faisons appel à des services tiers pour l'hébergement (Vercel) et les fonctionnalités d'IA (Google Gemini). Ces fournisseurs n'ont accès à vos données que pour exécuter ces tâches en notre nom et sont tenus de ne pas les divulguer ni les utiliser à d'autres fins.</li>
                                    <li><strong>Obligations légales :</strong> Nous pouvons divulguer vos informations si la loi l'exige.</li>
                                </ul>
                            </PolicySection>

                            <PolicySection title="4. Vos droits">
                                <p>Conformément à la réglementation en vigueur, vous disposez des droits suivants concernant vos données personnelles :</p>
                                 <ul className="list-disc list-inside space-y-2 pl-4">
                                    <li><strong>Droit d'accès :</strong> Vous pouvez demander une copie des données que nous détenons sur vous.</li>
                                    <li><strong>Droit de rectification :</strong> Vous pouvez modifier les informations de votre profil à tout moment.</li>
                                    <li><strong>Droit à l'effacement :</strong> Vous pouvez demander la suppression de votre compte et des données associées.</li>
                                </ul>
                                <p>Pour exercer ces droits, veuillez nous contacter à l'adresse e-mail suivante : <a href={`mailto:${labelInfo.emails.contact}`} className="text-alaiz-gold hover:underline">{labelInfo.emails.contact}</a>. Vous pouvez également gérer la plupart de vos informations directement depuis la <Link to="/profil" className="text-alaiz-gold hover:underline">page de votre profil</Link>.</p>
                            </PolicySection>

                             <PolicySection title="5. Cookies">
                                <p>Notre site utilise des cookies essentiels pour assurer son bon fonctionnement (par exemple, pour maintenir votre session de connexion) et des cookies de performance anonymes pour analyser le trafic. Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela pourrait affecter votre expérience sur le site.</p>
                            </PolicySection>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default PrivacyPolicyPage;