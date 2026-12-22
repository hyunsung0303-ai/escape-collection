package com.mygagyebu.app;
public class FilterTest {
    static int bad = 0;
    static void t(boolean want, String pkg, boolean sms, String title, String text) { if (Filter.keep(pkg, sms, title, text) != want) { bad++; System.out.println("✗ " + title + " / " + text); } }
    public static void main(String[] a) {
        String S = "com.samsung.android.messaging", K = "com.kakao.talk";
        t(true, S, true, "1588-1234", "[Web발신]\n신한카드(1234)승인 12,000원");
        t(true, S, true, "국민은행", "[KB]01/05 출금 5,500 잔액1,000");
        t(false, S, true, "엄마", "3만원 입금했어");
        t(false, S, true, "010-1234-5678", "50,000원 송금 부탁해");
        t(false, S, true, "15881234", "[Web발신] 인증번호 123456 결제 5,000원");
        t(true, K, false, "KB국민카드", "승인 12,000원 스타벅스");
        t(false, K, false, "김철수", "어제 결제한 12,000원 보냈어");
        t(true, "viva.republica.toss", false, "토스 5,000원 결제", "토스뱅크 통장 → 메가커피");
        t(true, "com.kbstar.kbbank", false, "KB스타뱅킹 입출금 알림", "거래가 발생했습니다");
        t(false, "org.telegram.messenger", false, "코인방", "10,000원 입금");
        t(false, "com.nhn.android.search", false, "NAVER 뉴스", "오늘의 날씨");
        System.out.println(bad == 0 ? "필터 11/11 통과" : bad + "개 실패"); System.exit(bad);
    }
}
