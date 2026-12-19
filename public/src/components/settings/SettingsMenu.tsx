import type { IconDefinition } from "@fortawesome/fontawesome-common-types";
import {
	faBook,
	faCamera,
	faChevronRight,
	faCog,
	faFileAlt,
	faMoneyCheck,
	faSignOutAlt,
	faTags,
	faWallet,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { SettingsViewId } from "../../types/settings";

/**
 * `SettingsMenu` のコンポーネントプロパティ。
 */
interface SettingsMenuProps {
	/** ナビゲーション実行時のコールバック関数 (viewId, title)。 */
	onNavigate: (viewId: SettingsViewId, title: string) => void;
	/** ガイド画面オープン関数。 */
	openGuide: () => void;
	/** 利用規約オープン関数。 */
	openTerms: () => void;
	/** ログアウト関数（省略可能）。 */
	onLogout?: () => void;
	/** アプリバージョン。 */
	appVersion: string;
}

/**
 * メニュー項目の内部表現。
 */
interface MenuItem {
	/** 遷移先のビューID。 */
	id: SettingsViewId;
	/** 表示タイトル。 */
	title: string;
	/** 表示アイコン。 */
	icon: IconDefinition;
	/** 説明文。 */
	desc: string;
}

/**
 * 設定メニューのリストを表示するコンポーネント。
 * 各設定項目へのナビゲーションボタンを提供する。
 * @param props - コンポーネントプロパティ。
 * @returns 設定メニューコンポーネント。
 */
export default function SettingsMenu({
	onNavigate,
	openGuide,
	openTerms,
	onLogout,
	appVersion,
}: SettingsMenuProps) {
	// メニュー項目の定義リスト
	const menuItems: MenuItem[] = [
		{
			id: "general",
			title: "一般設定",
			icon: faCog,
			desc: "表示期間、通知など",
		},
		{
			id: "accounts",
			title: "口座設定",
			icon: faWallet,
			desc: "資産・負債口座の管理",
		},
		{
			id: "categories",
			title: "カテゴリ設定",
			icon: faTags,
			desc: "支出・収入カテゴリの管理",
		},
		{
			id: "cards",
			title: "カード支払い設定",
			icon: faMoneyCheck,
			desc: "引き落とし口座、締め日設定",
		},
		{
			id: "scan",
			title: "スキャン設定",
			icon: faCamera,
			desc: "除外ワード、自動分類ルール",
		},
	];

	return (
		<div className="pb-6">
			<div className="bg-white border-b border-neutral-200 divide-y divide-neutral-100">
				{menuItems.map((item) => (
					<button
						key={item.id}
						onClick={() => onNavigate(item.id, item.title)}
						className="w-full text-left flex items-center py-3.5 px-5 bg-white hover:bg-neutral-50 transition"
					>
						<div className="w-8 h-8 rounded-md bg-primary-light flex items-center justify-center text-primary mr-3 shrink-0">
							<FontAwesomeIcon icon={item.icon} className="text-sm" />
						</div>
						<div className="flex flex-col">
							<span className="text-base font-medium text-neutral-900 leading-none">
								{item.title}
							</span>
							{item.desc && (
								<span className="text-xs text-neutral-600 mt-1 leading-none">
									{item.desc}
								</span>
							)}
						</div>
						<FontAwesomeIcon
							icon={faChevronRight}
							className="ml-auto text-neutral-400 text-sm"
						/>
					</button>
				))}
			</div>

			<div className="h-4"></div>

			<div className="bg-white border-y border-neutral-200 divide-y divide-neutral-100">
				<button
					onClick={openGuide}
					className="w-full text-left flex items-center py-3.5 px-5 bg-white hover:bg-neutral-50 transition"
				>
					<div className="w-8 h-8 rounded-md bg-success-light flex items-center justify-center text-success mr-3 shrink-0">
						<FontAwesomeIcon icon={faBook} className="text-sm" />
					</div>
					<span className="text-base font-medium text-neutral-900">
						使い方ガイド
					</span>
					<FontAwesomeIcon
						icon={faChevronRight}
						className="ml-auto text-neutral-400 text-sm"
					/>
				</button>

				<button
					onClick={openTerms}
					className="w-full text-left flex items-center py-3.5 px-5 bg-white hover:bg-neutral-50 transition"
				>
					<div className="w-8 h-8 rounded-md bg-neutral-100 flex items-center justify-center text-neutral-600 mr-3 shrink-0">
						<FontAwesomeIcon icon={faFileAlt} className="text-sm" />
					</div>
					<span className="text-base font-medium text-neutral-900">
						利用規約
					</span>
					<FontAwesomeIcon
						icon={faChevronRight}
						className="ml-auto text-neutral-400 text-sm"
					/>
				</button>
			</div>

			<div className="px-5 pt-4">
				{onLogout && (
					<button
						onClick={() => {
							if (confirm("ログアウトしますか？")) {
								onLogout();
							}
						}}
						className="w-full py-3 flex items-center justify-center gap-2 text-danger font-bold bg-danger-light hover:bg-danger/15 rounded-xl transition-colors mb-4"
					>
						<FontAwesomeIcon icon={faSignOutAlt} />
						ログアウト
					</button>
				)}

				<div className="text-center">
					<p className="text-xs text-neutral-400 font-mono">
						WalletWise Journal v{appVersion}
					</p>
					<p className="text-[10px] text-neutral-300 mt-1">
						© 2026 Fumiya ARAI. Licensed under AGPL v3.
					</p>
				</div>
			</div>
		</div>
	);
}
