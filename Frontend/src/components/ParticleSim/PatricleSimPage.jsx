import Banner from "../Banner"
import ParticleSim from "./ParticleSim"
import ImgBanner1 from '../../assets/particle_simulator_banner2.jpg'

function ParticleSimPage(){
    return(<div className="page-particle-simulator">
        <Banner src={ImgBanner1} text="Particle simulator" height="auto" nohex={true} />
        <ParticleSim />
    </div>)
}
export default ParticleSimPage