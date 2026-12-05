import React from "react";
import GuidePage from "./_testing-portal-guide/GuidePage";
import IosEn from "./_testing-portal-guide/ios/en.mdx";
import IosTr from "./_testing-portal-guide/ios/tr.mdx";
import IosDe from "./_testing-portal-guide/ios/de.mdx";
import IosFr from "./_testing-portal-guide/ios/fr.mdx";
import AndroidEn from "./_testing-portal-guide/android/en.mdx";
import AndroidTr from "./_testing-portal-guide/android/tr.mdx";
import AndroidDe from "./_testing-portal-guide/android/de.mdx";
import AndroidFr from "./_testing-portal-guide/android/fr.mdx";

// Testing Portal guide for testers, opened from the portal's help link:
// /static/testing-portal-guide?platform=<ios|android>&lang=<en|tr|de|fr>.
// Both parameters are optional; see GuidePage for how they are picked.
// The first platform and the first language of each list are the fallbacks.
const GUIDES = {
  ios: [
    {
      code: "en",
      Content: IosEn,
      title: "Testing Portal Guide for iOS Testers",
      description:
        "Learn how to open the Testing Portal, sign in, find a shared version, and install it on your iPhone or iPad.",
    },
    {
      code: "tr",
      Content: IosTr,
      title: "iOS Test Kullanıcıları için Testing Portal Rehberi",
      description:
        "Testing Portal'ı açmayı, giriş yapmayı, paylaşılan bir sürümü bulmayı ve iPhone ya da iPad'inize yüklemeyi öğrenin.",
    },
    {
      code: "de",
      Content: IosDe,
      title: "Testing Portal-Anleitung für iOS-Tester",
      description:
        "Erfahren Sie, wie Sie das Testing Portal öffnen, sich anmelden, eine geteilte Version finden und auf Ihrem iPhone oder iPad installieren.",
    },
    {
      code: "fr",
      Content: IosFr,
      title: "Guide du Testing Portal pour les testeurs iOS",
      description:
        "Découvrez comment ouvrir le Testing Portal, vous connecter, trouver une version partagée et l'installer sur votre iPhone ou iPad.",
    },
  ],
  android: [
    {
      code: "en",
      Content: AndroidEn,
      title: "Testing Portal Guide for Android Testers",
      description:
        "Learn how to open the Testing Portal, sign in, find a shared version, and install it on your Android phone or tablet.",
    },
    {
      code: "tr",
      Content: AndroidTr,
      title: "Android Test Kullanıcıları için Testing Portal Rehberi",
      description:
        "Testing Portal'ı açmayı, giriş yapmayı, paylaşılan bir sürümü bulmayı ve Android telefonunuza ya da tabletinize yüklemeyi öğrenin.",
    },
    {
      code: "de",
      Content: AndroidDe,
      title: "Testing Portal-Anleitung für Android-Tester",
      description:
        "Erfahren Sie, wie Sie das Testing Portal öffnen, sich anmelden, eine geteilte Version finden und auf Ihrem Android-Smartphone oder -Tablet installieren.",
    },
    {
      code: "fr",
      Content: AndroidFr,
      title: "Guide du Testing Portal pour les testeurs Android",
      description:
        "Découvrez comment ouvrir le Testing Portal, vous connecter, trouver une version partagée et l'installer sur votre téléphone ou tablette Android.",
    },
  ],
};

export default function TestingPortalGuide() {
  return <GuidePage guides={GUIDES} />;
}
