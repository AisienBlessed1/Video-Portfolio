import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface VideoCardProps {
  title: string;
  subtext: string;
  vimeoId: string;
  className?: string;
}

export const VideoCard: React.FC<VideoCardProps> = ({ title, subtext, vimeoId, className }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className={cn(
        "glass-card group overflow-hidden flex flex-col h-full",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        <iframe
          src={`https://player.vimeo.com/video/${vimeoId}?autoplay=0&title=0&byline=0&portrait=0&badge=0`}
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-medium mb-2">{title}</h3>
        <p className="text-text-muted text-sm mt-auto">{subtext}</p>
      </div>
    </motion.div>
  );
};
