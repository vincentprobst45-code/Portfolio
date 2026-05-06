
import logoAndroid from '../assets/android-logo.png'

import "../css/android.scss"

function Android(){
    return(
        <section className='section-android'>
            <div className='android-banner-container'>
                <div className='android-logo-container'>
                    <img src={logoAndroid} />
                    <h1>Android</h1>
                </div>
            </div>
            <p>Création, développement, mise sur le marché et suivi SEA du jeu Spiny Ball sur Android</p>
            <p>Le jeu a été développé en C++ sur Android Studio avec le kit de développement natif NDK et en utilisant la librairie graphique 2D SDL2</p>
            <p>Après upload sur le Playstore une campagne marketing Google Ads a été mise en place pour en faire la promotion</p>
            <p>Le jeu rapportait de l'argent via des publicités Google Ads</p>
        </section>
    )
}
export default Android