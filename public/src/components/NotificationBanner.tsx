import { useCallback, useEffect, useRef, useState } from "react";
import Portal from "./ui/Portal";

/**
 * 通知データの型定義。
 */
interface NotificationData {
	message: string;
	type: "success" | "warning" | "error" | "info";
}

/**
 * グローバル通知バナーを表示するコンポーネント。
 * カスタムイベント `walletwise-notification` をリッスンし、通知メッセージを画面上部に表示する。
 * 通知は数秒後に自動的に消える。
 * @returns 通知バナーコンポーネント。
 */
const NotificationBanner = () => {
	const [notification, setNotification] = useState<NotificationData | null>(null);
	const [isVisible, setIsVisible] = useState(false);
	const hideTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
		undefined,
	);
	const unmountTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
		undefined,
	);
	const rafIdRef = useRef<number | undefined>(undefined);

	const clearTimers = useCallback(() => {
		if (hideTimerRef.current) {
			clearTimeout(hideTimerRef.current);
			hideTimerRef.current = undefined;
		}
		if (unmountTimerRef.current) {
			clearTimeout(unmountTimerRef.current);
			unmountTimerRef.current = undefined;
		}
		if (rafIdRef.current !== undefined) {
			cancelAnimationFrame(rafIdRef.current);
			rafIdRef.current = undefined;
		}
	}, []);

	const dismiss = useCallback(() => {
		if (hideTimerRef.current) {
			clearTimeout(hideTimerRef.current);
			hideTimerRef.current = undefined;
		}
		setIsVisible(false);
		if (unmountTimerRef.current) clearTimeout(unmountTimerRef.current);
		unmountTimerRef.current = setTimeout(() => {
			setNotification(null);
			unmountTimerRef.current = undefined;
		}, 350);
	}, []);

	/**
	 * 通知イベントを監視する副作用。
	 * 通知を受け取ると表示状態にし、一定時間後に非表示にするタイマーをセットする。
	 */
	useEffect(() => {
		const handleNotification = (e: Event) => {
			const customEvent = e as CustomEvent<NotificationData>;
			clearTimers();
			const { message, type } = customEvent.detail;
			setNotification({ message, type });
			rafIdRef.current = requestAnimationFrame(() => {
				setIsVisible(true);
				rafIdRef.current = undefined;
			});

			// 3秒後に自動的に非表示にする。
			hideTimerRef.current = setTimeout(() => {
				dismiss();
			}, 3000);
		};

		window.addEventListener("walletwise-notification", handleNotification);
		return () => {
			window.removeEventListener("walletwise-notification", handleNotification);
			clearTimers();
		};
	}, [clearTimers, dismiss]);

	const typeConfig = {
		success: "bg-success",
		warning: "bg-warning",
		error: "bg-danger",
		info: "bg-primary",
	};

	const bgColor = notification
		? typeConfig[notification.type] || typeConfig.error
		: typeConfig.error;

	return (
		<Portal>
			{notification && (
				/* iOS 26以降のSafariで上部バーの色が通知色にサンプリング・固定されるのを防ぐため、
				   上端(y=0〜4px)および画面両端から離し、幅もサンプリング閾値(約80%)未満の75%に抑えたフローティングトーストとして描画する */
				<div
					className={`fixed top-[calc(env(safe-area-inset-top,0px)+0.75rem)] inset-x-0 mx-auto w-[75%] max-w-md z-100 pointer-events-none transition-all duration-300 ease-in-out ${
						isVisible
							? "translate-y-0 opacity-100"
							: "-translate-y-[calc(100%+1.5rem)] opacity-0"
					}`}
					onTransitionEnd={() => {
						if (!isVisible) {
							clearTimers();
							setNotification(null);
						}
					}}
				>
					<div
						role="status"
						aria-live="polite"
						className={`w-full px-5 py-3.5 rounded-xl text-center text-sm text-white font-bold shadow-lg pointer-events-auto cursor-pointer ${bgColor}`}
						onClick={dismiss}
					>
						<span id="notification-message">{notification.message}</span>
					</div>
				</div>
			)}
		</Portal>
	);
};

export default NotificationBanner;
