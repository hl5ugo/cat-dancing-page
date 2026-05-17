import catSvg from '../assets/images/cat.svg';

const speedMap = { slow: '2s', normal: '1s', fast: '0.5s' };

export default function DancingCat({ isPlaying, speed }) {
  const duration = speedMap[speed] || '1s';

  const style = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    '--dance-duration': duration,
  };

  return (
    <div className="cat-stage">
      <div className="cat-shadow" style={{ animationPlayState: isPlaying ? 'running' : 'paused', '--dance-duration': duration }} />
      <div className="cat-wrapper" style={style}>
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
      </div>
      <div className="music-notes" aria-hidden="true">
        {isPlaying && (
          <>
            <span className="note note-1">♪</span>
            <span className="note note-2">♫</span>
            <span className="note note-3">♩</span>
            <span className="note note-4">♬</span>
          </>
        )}
      </div>
    </div>
  );
}
