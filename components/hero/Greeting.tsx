'use client';

import clsx from 'clsx';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { seasonalGreetings } from '@/lib/greeting';

const noSubscription = () => () => {};

/**
 * Cycles สวัสดี → 你好 → Hi on its own line, so the name below never reflows. Decorative.
 * Around New Year, Lunar New Year and Songkran it cycles that greeting instead. The date is read in the
 * browser, so the static export never ships a stale one.
 */
export function Greeting({ words: everyday }: { words: readonly string[] }) {
	const words = useSyncExternalStore(
		noSubscription,
		() => seasonalGreetings(new Date()) ?? everyday,
		() => everyday,
	);
	const [i, setI] = useState(words.length - 1);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const id = window.setInterval(() => setI((n) => (n + 1) % words.length), 2600);
		return () => window.clearInterval(id);
	}, [words.length]);

	return (
		<LazyMotion features={domAnimation} strict>
			<MotionConfig reducedMotion="user">
				<span className="relative inline-grid h-[1.3em] overflow-hidden align-bottom">
					<AnimatePresence mode="popLayout" initial={false}>
						<m.span
							key={words[i]}
							initial={{ y: '0.45em', opacity: 0, filter: 'blur(4px)' }}
							animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
							exit={{ y: '-0.45em', opacity: 0, filter: 'blur(4px)' }}
							transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
							// Seasonal greetings are longer: shrink them on phones so none wrap out of the one-line box.
							className={clsx('whitespace-nowrap text-accent', words !== everyday && 'max-sm:text-[0.8em]')}
						>
							{words[i]}
							<span className="text-muted"> —</span>
						</m.span>
					</AnimatePresence>
				</span>
			</MotionConfig>
		</LazyMotion>
	);
}
