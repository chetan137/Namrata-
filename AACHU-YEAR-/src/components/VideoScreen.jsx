"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

export default function VideoScreen() {
    const videoRef = useRef(null)
    const [showSurprise, setShowSurprise] = useState(false)

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(error => console.log("Video play failed:", error))
        }
    }, [])

    return (
        <motion.div
            initial={{ opacity: 0, }}
            animate={{ opacity: 1, }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        >
            <video
                ref={videoRef}
                className={`w-full h-full object-cover transition-opacity duration-1000 ${showSurprise ? 'opacity-40' : 'opacity-100'}`}
                autoPlay
                muted={false}
                playsInline
                onEnded={() => setShowSurprise(true)}
            >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {showSurprise && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="absolute z-10 w-full max-w-4xl px-4 h-[80vh] flex flex-col justify-center items-center"
                >
                    <div className="bg-black/40 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-pink-500/30 shadow-[0_0_30px_rgba(236,72,153,0.3)] overflow-y-auto max-h-full scrollbar-hide text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]">
                            Happy New Year ❤️ SWEET HEART <span className="text-pink-500">2026</span>
                        </h1>


                    
                    </div>
                </motion.div>
            )}
        </motion.div>
    )
}
