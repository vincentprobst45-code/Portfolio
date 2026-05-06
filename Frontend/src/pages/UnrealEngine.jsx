import "./unrealengine.scss"
import Banner from "../components/Banner"
import unrealbanner from "../assets/unreal/unreal_engine_banner.jpg"

function UnrealEngine(){
    return(
    <section className="section-unrealengine">
        <Banner src={unrealbanner} text="" height="auto"/>
        <h1>Unreal Engine</h1>
        <h2>4 ans d'expérience</h2>
        <h2>Développement en solo d'un FPS AA</h2>
            <h3>Développement de fonctionnalitées complexes</h3>
                <h4>Open World de 8km2 persistant</h4>
                    <p>Chaque objet physique/élément de gameplay est sauvegardé avec son emplacement, sa rotation, ses caractéristiques sur un fichier
                        de sauvegarde de taille minimale
                    </p>
                    <p>Chargement et déchargement fluide des éléments en fonction des déplacements du joueur grâce à un système avancé de boites de sauvegarde à tickrate variable</p>
                    <p>Création d'outils de développements pour peupler et modifier le monde</p>
                    <p>Nombreuses optimisations GPU et CPU pour des graphismes réalistes et un monde dynamique</p>
                <h4>Animations de Skeletal Mesh multi-couches</h4>
                    <p>Système ALS profondément modifié pour des animations performantes de plus de 200 skeletal mesh visibles à l'écran</p>
                    <p>Multiples couches d'animations dépendantes du contexte pour des comportements et des mouvements réalistes</p>
                <h4>Interactions d'IA avec gestion d'animations en State Machine</h4>
                    <p>Système codé en State Machine pour des interactions entre personnages fluides, crédibles, en surcouche des
                        autres couches d'animations
                    </p>
                <h4>Animations physics-based</h4>
                    <p>Surcouches d'animations basées sur la physique pour les impacts de balles et la perte de contrôle progressive du corps</p>
                <h4>Animations de boss de plusieurs dizaines de mètres de hauteur</h4>
                    <p>Gestion des déplacements sur terrains complexes</p>
                    <p>Gestion d'animations avec cible et timings</p>
                    <p>(Peau destrucible à venir)</p>
                <h4>Animations du personnage principal</h4>
                    <p>Control Rig personnalisé multi-fonctions pour faciliter le travail d'animation</p>
                    <p>Manipulation des objets et des armes précises et réalistes</p>
                    <p>Dash, glissades, vaulting</p>
                <h4>GPS au poignet interactif</h4>
                    <p>Affichage de l'écran integré au monde en 3D</p>
                    <p>Carte interactive zoomable et ergonomique avec fonctionnalitées dynamiques</p>
                    <p></p>
                <h4>Utilisation de simulations de fluides optimisés</h4>
                    <p>Système Niagara 3D optimisé pour le temps réel</p>
                    <p>Ajouts de systèmes Niagara additionels sur les bones du skeletal mesh prenant en compte leurs vélocitées</p>
                <h4>Déclenchements d'effets de particules sur des points précis des UV</h4>
                    <p>Calcul du point d'impact en fonction des coordonnées UV</p>
                    <p></p>
                <h4>IA avancée, comportements de prédateur et de meute</h4>
                <p></p>
            <h3>Connaissances du moteur</h3>
                <h4>Utilisation de la plupart des fonctionnalitées d'Unreal Engine</h4>
                    <p>Blueprints ,Materials, Sequencer, Control Rig, Landscape, Metasound, Navmesh, Niagara, 
                        Chaos Physics,World Partition, Unreal Insights, etc...</p>
                <h4>Connaissances appronfondies du fonctionnement d'Unreal et des optimisations possibles</h4>
                    <p>Fonctionnement et subtilités des Objects, Actors, Mesh, etc...</p>
                    <p>Systèmes tels que Nanite, Lumen, Virtual Shadow Maps, les Anti-Aliasing, etc...</p>
                    <p>Analyse détaillée des threads</p>
    </section>)
}
export default UnrealEngine