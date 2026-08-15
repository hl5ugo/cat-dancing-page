import './styles/animations.css';
import './styles/global.css';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import AdSlot from './components/AdSlot';
import AffiliateProducts from './components/AffiliateProducts';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation();

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} speed={speed} />
      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        onToggle={toggle}
        onSpeedChange={changeSpeed}
      />
      <AdSlot />
      <AffiliateProducts />
    </Layout>
  );
}
