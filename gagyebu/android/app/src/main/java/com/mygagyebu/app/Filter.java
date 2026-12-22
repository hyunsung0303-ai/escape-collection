package com.mygagyebu.app;

import java.util.regex.Pattern;

/** 어떤 알림을 저장할지 정한다. 사적인 대화는 저장하지 않는 것이 목적. (안드로이드 의존 없음 → 단독 검사 가능) */
final class Filter {
    private static final Pattern WORD = Pattern.compile("입금|출금|승인|결제|이체|송금|사용|보냈|받았|취소|환급|인출|납부|거래");
    private static final Pattern AMOUNT = Pattern.compile("\\d{1,3}(,\\d{3})+|\\d\\s*원|\\d\\s*만\\s*(\\d\\s*천)?\\s*원|(USD|JPY|EUR|CNY|US\\$|\\$|¥|€)\\s*\\d");
    private static final Pattern DROP = Pattern.compile("인증\\s?번호|인증\\s?코드|OTP|\\(광고\\)", Pattern.CASE_INSENSITIVE);
    private static final Pattern FIN = Pattern.compile("은행|뱅크|카드|페이|증권|금고|신협|수협|농협|우체국|토스|bank|card|\\bpay|SOL|KB|NH|IBK", Pattern.CASE_INSENSITIVE);
    private static final Pattern BIZ_NO = Pattern.compile("^(\\+?82)?[-\\s]?1[5-9]\\d{2}[-\\s]?\\d{4}$");
    private static final Pattern WEB = Pattern.compile("\\[(Web\\s?발신|국제발신)\\]", Pattern.CASE_INSENSITIVE);
    private static final Pattern CHAT = Pattern.compile("^(jp\\.naver\\.line|org\\.telegram|com\\.instagram|com\\.facebook|com\\.discord|com\\.Slack|com\\.whatsapp|com\\.nhn\\.android\\.band|com\\.twitter|com\\.google\\.android\\.gm$|com\\.samsung\\.android\\.email|com\\.microsoft\\.(office|teams)|com\\.google\\.android\\.calendar)");

    static boolean isSms(String pkg, String defaultSms) {
        return pkg.equals(defaultSms) || pkg.equals("com.samsung.android.messaging") || pkg.equals("com.google.android.apps.messaging")
            || pkg.equals("com.android.mms") || pkg.equals("com.skt.prod.dialer") || pkg.equals("com.lge.message");
    }
    static boolean isKakao(String pkg) { return pkg.equals("com.kakao.talk"); }

    static boolean keep(String pkg, boolean sms, String title, String text) {
        String all = title + "\n" + text;
        if (DROP.matcher(all).find()) return false;
        if (CHAT.matcher(pkg).find()) return false;
        if (sms && !(WEB.matcher(text).find() || BIZ_NO.matcher(title.trim()).find() || FIN.matcher(title).find())) return false;
        // 카톡은 금융회사 이름의 채널(알림톡)만. 친구·단톡방 대화는 버린다
        if (isKakao(pkg) && !FIN.matcher(title).find()) return false;
        if (!WORD.matcher(all).find()) return false;
        // 금액이 없어도 금융 앱이면 남긴다 → '내용 숨김' 설정을 사용자에게 알려줄 수 있다
        return AMOUNT.matcher(all).find() || (!sms && !isKakao(pkg) && FIN.matcher(title).find() && Pattern.compile("입출금|입금|출금|승인").matcher(all).find());
    }
}
