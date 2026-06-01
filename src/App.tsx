import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Play } from 'lucide-react';
import confetti from 'canvas-confetti';
import Yeoreum from './components/Yeoreum';
import { STAGES, getReaction, OptionId } from './data';
import { audioManager } from './lib/audio';

export default function App() {
    const [started, setStarted] = useState(false);
    const [stageIdx, setStageIdx] = useState(0);
    const [charStatus, setCharStatus] = useState('default');
    const [message, setMessage] = useState<string | null>(null);
    const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
    const [isEnd, setIsEnd] = useState(false);
    const [showStory, setShowStory] = useState(false);

    // End game effects
    useEffect(() => {
        if (isEnd) {
            audioManager.stopBgm();
            audioManager.playVictory();
            
            const duration = 5 * 1000;
            const animationEnd = Date.now() + duration;

            const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

            const interval: any = setInterval(function() {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 40 * (timeLeft / duration);
                
                // Fireworks effect
                confetti({
                    startVelocity: 30,
                    spread: 360,
                    ticks: 60,
                    zIndex: 100,
                    particleCount,
                    origin: { x: randomInRange(0.1, 0.9), y: randomInRange(0.1, 0.4) },
                    colors: ['#ff0000', '#00ff00', '#0000ff', '#fcd34d', '#f472b6', '#38bdf8', '#fbbf24', '#a78bfa'],
                    shapes: ['square', 'circle']
                });
            }, 250);
            
            return () => clearInterval(interval);
        }
    }, [isEnd]);

    const getImageUrl = () => {
        if (isEnd) return 'https://drmiri.uk/과제/옷.png';
        if (!started) return 'https://drmiri.uk/과제/기본.png';
        
        if (charStatus === 'default') {
            if (stageIdx === 0) return 'https://drmiri.uk/과제/기본.png';
            if (stageIdx === 1) return 'https://drmiri.uk/과제/놀이터.png';
            if (stageIdx === 2) return 'https://drmiri.uk/과제/옷.png';
        }
        
        switch (charStatus) {
            case 'heat_stroke': return 'https://drmiri.uk/과제/패딩.png';
            case 'heat_stroke_recovered': return 'https://drmiri.uk/과제/옷.png';
            case 'heat_exhaustion': return 'https://drmiri.uk/과제/컵라면.png';
            case 'heat_exhaustion_recovered': return 'https://drmiri.uk/과제/선풍기.png';
            case 'stomachache': return 'https://drmiri.uk/과제/아이스크림.png';
            case 'hot_food': return 'https://drmiri.uk/과제/컵라면.png';
            case 'fully_recovered': return 'https://drmiri.uk/과제/물.png';
        }
        
        return 'https://drmiri.uk/과제/기본.png';
    };

    const handleDrop = (id: OptionId, isCorrect: boolean) => {
        if (message) return; // Prevent drops during message overlay
        const reaction = getReaction(id);
        setCharStatus(reaction.charStatus);
        setMessage(reaction.msg);
        setIsCurrentCorrect(isCorrect);
        
        if (isCorrect) {
            audioManager.playCorrect();
        } else {
            audioManager.playWrong();
        }
    };

    const tryAgain = () => {
        setMessage(null);
        setCharStatus('default');
    };

    const nextStage = () => {
        setMessage(null);
        setCharStatus('default');
        if (stageIdx === 2) {
            setIsEnd(true);
        } else {
            setStageIdx(s => s + 1);
        }
    };

    const restartGame = () => {
        setStarted(false);
        setStageIdx(0);
        setCharStatus('default');
        setMessage(null);
        setIsCurrentCorrect(false);
        setIsEnd(false);
        setShowStory(false);
        audioManager.stopBgm();
    };

    const startGame = () => {
        setStarted(true);
        audioManager.startBgm();
    };

    if (!started) {
         return (
             <div className="h-[100dvh] w-full bg-blue-50 flex flex-col items-center justify-center p-4 overflow-hidden text-center">
                 <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white p-6 rounded-[2.5rem] shadow-2xl max-w-md w-full border-[4px] border-blue-200 flex flex-col items-center">
                     <h1 className="text-3xl text-blue-600 font-black mb-2 leading-normal drop-shadow-sm">여름이 구출 작전!</h1>
                     <p className="text-lg text-gray-700 mb-2 font-medium break-keep">여름이가 찜통 더위에 힘들어하고 있어요.<br/>안전한 '물건'을 찾아주세요!</p>
                     <div className="scale-75 origin-top mb-[-60px]">
                        <Yeoreum status="default" imageUrl={getImageUrl()} />
                     </div>
                     <button onClick={startGame} className="mt-4 bg-blue-500 hover:bg-blue-600 active:scale-95 transition-transform text-white text-2xl py-3 px-8 rounded-full font-bold shadow-xl shadow-blue-200 flex items-center justify-center gap-3 w-full">
                        게임 시작! <Play fill="currentColor" size={24} />
                     </button>
                 </motion.div>
             </div>
         )
    }

    if (isEnd) {
        return (
            <div className="h-[100dvh] w-full bg-pink-50 flex flex-col items-center justify-center p-4 overflow-hidden text-center">
                {!showStory ? (
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center">
                        <h1 className="text-4xl text-pink-500 mb-6 font-black drop-shadow-sm tracking-tight">🎉 완벽해! 🎉</h1>
                        <div className="scale-90 my-2">
                           <Yeoreum status="fully_recovered" imageUrl={getImageUrl()} />
                        </div>
                        <p className="text-2xl mt-4 mb-6 text-gray-800 font-bold bg-white px-6 py-3 rounded-3xl shadow-sm border-2 border-pink-100">여름이가 건강해졌어요!</p>
                        <button onClick={() => {
                            setShowStory(true);
                            new Audio('https://drmiri.uk/%EA%B3%BC%EC%A0%9C/%EC%95%88%EB%83%A5.wav').play();
                        }} className="bg-blue-500 text-white text-xl py-4 px-8 rounded-full font-bold shadow-xl shadow-blue-200 hover:scale-105 active:scale-95 transition-transform flex items-center gap-2">
                            여름이의 이야기 듣기 <Volume2 size={24} />
                        </button>
                    </motion.div>
                ) : (
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="w-full max-w-md relative flex flex-col items-center">
                        <div className="scale-90">
                           <Yeoreum status="fully_recovered" imageUrl={getImageUrl()} />
                        </div>
                        <div className="bg-white rounded-[2rem] p-6 mt-4 border-[4px] border-pink-300 shadow-xl relative w-full mb-6">
                             <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[20px] border-b-pink-300" />
                             <p className="text-2xl text-gray-800 leading-relaxed font-bold break-keep text-center">
                                 "행복반 친구들아 나를 구해줘서 정말 고마워! 안녕~ 👋"
                             </p>
                        </div>
                        <button onClick={restartGame} className="bg-pink-500 text-white text-xl py-3 px-8 rounded-full font-bold shadow-xl shadow-pink-200 active:scale-95 transition-transform w-full">
                            처음부터 다시하기
                        </button>
                    </motion.div>
                )}
            </div>
        )
    }

    const stage = STAGES[stageIdx];
    const bgColors = [
        'bg-gradient-to-b from-sky-200 to-yellow-50', // Sunny outside
        'bg-gradient-to-b from-orange-200 to-red-50', // Very Hot outside
        'bg-gradient-to-b from-emerald-100 to-sky-50', // Cool inside
    ];

    return (
        <div className={`h-[100dvh] w-full flex flex-col relative overflow-hidden transition-colors duration-1000 select-none ${bgColors[stageIdx]}`}>
            {/* Header Stage Info */}
            <div className="pt-4 px-4 pb-2 shrink-0 flex flex-col items-center z-10 w-full h-[25vh]">
               <div className="bg-white/95 backdrop-blur-md rounded-[2rem] p-4 shadow-md border-2 border-white/50 text-center w-full max-w-[90%] mx-auto block max-h-[100%]">
                   <div className="text-lg font-bold text-blue-500 mb-1 tracking-wide">단계 {stage.id}/3</div>
                   <p className="text-lg md:text-xl text-gray-800 font-bold leading-snug break-keep overflow-auto">{stage.situation}</p>
               </div>
            </div>

            {/* Main Play Area (Dropzone) */}
            <div id="yeoreum-dropzone" className="flex-1 w-full relative flex flex-col items-center justify-center max-w-lg mx-auto z-0 min-h-0 min-h-[50vh] mt-[-30px]">
                <div className={`transition-transform duration-500 w-full flex justify-center items-center ${message ? 'scale-75 translate-y-20' : 'scale-90 lg:scale-100'}`}>
                    <Yeoreum status={charStatus} imageUrl={getImageUrl()} />
                </div>
                
                {/* Reaction Alert Box (Appears above the character) */}
                <AnimatePresence>
                    {message && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-[-10px] md:top-0 left-0 right-0 px-4 z-50 flex flex-col items-center"
                        >
                             <div className={`rounded-[2rem] px-5 py-4 w-[90%] max-w-md text-center shadow-2xl border-[4px] ${isCurrentCorrect ? 'bg-green-50 border-green-400' : 'bg-orange-50 border-orange-400'} flex flex-col items-center`}>
                                  <p className="text-[1.2rem] mb-3 text-gray-800 leading-snug font-bold break-keep">{message}</p>
                                  {isCurrentCorrect ? (
                                      <button onClick={nextStage} className="bg-green-500 text-white text-xl py-3 px-8 rounded-full font-bold shadow-md active:scale-95 transition-transform w-full">
                                          {stageIdx === 2 ? '결과 보기!' : '다음 단계로!'}
                                      </button>
                                  ) : (
                                      <button onClick={tryAgain} className="bg-orange-500 text-white text-xl py-3 px-8 rounded-full font-bold shadow-md active:scale-95 transition-transform w-full">
                                          다시 고를래!
                                      </button>
                                  )}
                             </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Item Shelf */}
            <div className="shrink-0 pb-6 pt-4 px-4 w-full h-[25vh] max-h-[160px] mx-auto bg-white/50 backdrop-blur-xl rounded-t-[2.5rem] shadow-[0_-10px_30px_rgba(0,0,0,0.06)] border-t border-white/70 z-30 flex items-center justify-around gap-2">
                {stage.options.map(opt => (
                    <OptionCard key={opt.id} id={opt.id} emoji={opt.emoji} images={opt.images} isCorrect={opt.isCorrect} onDrop={handleDrop} disabled={!!message} />
                ))}
            </div>
        </div>
    );
}

function OptionCard({ id, emoji, images, isCorrect, onDrop, disabled }: { id: string, emoji: string, images?: string[], isCorrect: boolean, onDrop: (id: OptionId, c: boolean) => void, disabled: boolean }) {
    // Generate slight random rotation between -6 and 6 degrees for playful feel
    const randomRotation = (Math.random() - 0.5) * 12;

    return (
        <motion.div
            drag={!disabled}
            dragSnapToOrigin
            onDragEnd={(e, info) => {
                const el = document.getElementById('yeoreum-dropzone');
                if (el) {
                    const rect = el.getBoundingClientRect();
                    // Allow dropping anywhere in the upper portion
                    if (info.point.y < window.innerHeight - 150) {
                        onDrop(id as OptionId, isCorrect);
                    }
                }
            }}
            className={`w-[100px] h-[100px] shrink-0 bg-white rounded-[1.5rem] shadow-lg flex items-center justify-center text-5xl active:cursor-grabbing border-4 border-white cursor-grab 
                ${disabled ? 'opacity-30 pointer-events-none' : 'hover:border-blue-200 transition-colors'}`}
            whileDrag={{ scale: 1.15, zIndex: 100, rotate: randomRotation }}
        >
            {images && images.length > 0 ? (
                <div className="flex flex-wrap justify-center items-center gap-1 p-2 w-full h-full">
                    {images.map((img, i) => (
                        <img key={i} src={img} alt="item" className={`${images.length === 1 ? 'w-16 h-16' : 'w-[40px] h-[40px]'} object-contain pointer-events-none drop-shadow-sm`} referrerPolicy="no-referrer" />
                    ))}
                </div>
            ) : (
                emoji
            )}
        </motion.div>
    );
}