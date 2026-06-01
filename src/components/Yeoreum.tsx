import { motion } from 'motion/react';
import { Heart, Star, Flame } from 'lucide-react';

export default function Yeoreum({ imageUrl, status }: { imageUrl?: string, status: string }) {
    return (
        <motion.div
            className="relative flex flex-col items-center justify-end h-[340px] select-none"
            animate={
                status === 'heat_stroke' ? { rotate: [0, -5, 5, -5, 5, 0], scale: [1, 0.95, 0.9, 0.95, 1], originY: 1 } :
                status === 'hot_food' ? { y: [0, -20, 0], transition: { repeat: Infinity, duration: 0.3 } } :
                status === 'heat_exhaustion' ? { x: [-5, 5, -5], transition: { repeat: Infinity, duration: 0.6 } } :
                {}
            }
        >
            {/* Status effects */}
            {status === 'heat_exhaustion' && (
                <motion.div className="absolute -top-10 flex space-x-2 z-50" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
                    <Star className="text-yellow-400 fill-yellow-400 drop-shadow-md" size={32} />
                    <Star className="text-yellow-400 fill-yellow-400 drop-shadow-md" size={24} />
                    <Star className="text-yellow-400 fill-yellow-400 drop-shadow-md lg" size={32} />
                </motion.div>
            )}
            {status === 'hot_food' && (
                <motion.div className="absolute -top-16 text-red-500 z-50">
                    <Flame size={72} strokeWidth={1} className="fill-red-500 animate-pulse drop-shadow-lg" />
                </motion.div>
            )}
            {status === 'fully_recovered' && (
                <motion.div className="absolute -top-20 flex space-x-6 z-50">
                    <motion.div animate={{ y: [0, -30], opacity: [1, 0], scale: [1, 1.2] }} transition={{ repeat: Infinity, duration: 1.2 }}><Heart className="text-pink-500 fill-pink-500 drop-shadow-md" size={48} /></motion.div>
                    <motion.div animate={{ y: [0, -40], opacity: [1, 0], scale: [1, 1.5] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}><Heart className="text-red-500 fill-red-500 drop-shadow-md" size={64}/></motion.div>
                </motion.div>
            )}

            {/* Character Image */}
            {imageUrl && (
                <img src={imageUrl} alt="여름이" className="h-[340px] w-auto object-contain drop-shadow-md pointer-events-none relative z-20" referrerPolicy="no-referrer" />
            )}
        </motion.div>
    );
}
