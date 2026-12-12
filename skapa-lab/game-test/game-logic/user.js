const TG_USER_ID = 'tg_user_id';

function saveTelegramUserId() {
    const tg = window.Telegram?.WebApp;
    if (!tg) return null;
    const userId = tg.initDataUnsafe?.user?.id;
    if (userId) {
        localStorage.setItem(TG_USER_ID, userId);
    }
    return userId;
}

function getTelegramUserId() {
    return localStorage.getItem(TG_USER_ID) || null;
}

export function getCurrentUserId() {
    let userId = getTelegramUserId() || saveTelegramUserId();
    if (!userId) {
        userId = '953768018'; // fallback test ID
        console.warn('⚠️ No Telegram ID found. Using test ID:', userId);
    }

    return userId;
}