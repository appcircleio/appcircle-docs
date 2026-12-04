import React from "react";
import GuidePage from "../_testing-portal-guide/GuidePage";
import En from "../_testing-portal-guide/ios/en.mdx";
import Tr from "../_testing-portal-guide/ios/tr.mdx";
import De from "../_testing-portal-guide/ios/de.mdx";
import Fr from "../_testing-portal-guide/ios/fr.mdx";

// Testing Portal guide for iOS testers: /static/testing-portal-guide/ios?lang=<en|tr|de|fr>.
// The Android guide is in android.js.
const LANGUAGES = [
  {
    code: "en",
    Content: En,
    title: "Testing Portal Guide for iOS Testers",
    description:
      "Learn how to open the Testing Portal, sign in, find a shared version, and install it on your iPhone or iPad.",
  },
  {
    code: "tr",
    Content: Tr,
    title: "iOS Test Kullanıcıları için Testing Portal Rehberi",
    description:
      "Testing Portal'ı açmayı, giriş yapmayı, paylaşılan bir sürümü bulmayı ve iPhone ya da iPad'inize yüklemeyi öğrenin.",
  },
  {
    code: "de",
    Content: De,
    title: "Testing Portal-Anleitung für iOS-Tester",
    description:
      "Erfahren Sie, wie Sie das Testing Portal öffnen, sich anmelden, eine geteilte Version finden und auf Ihrem iPhone oder iPad installieren.",
  },
  {
    code: "fr",
    Content: Fr,
    title: "Guide du Testing Portal pour les testeurs iOS",
    description:
      "Découvrez comment ouvrir le Testing Portal, vous connecter, trouver une version partagée et l'installer sur votre iPhone ou iPad.",
  },
];

export default function TestingPortalGuideIos() {
  return <GuidePage languages={LANGUAGES} />;
}
