import React from "react";
import GuidePage from "../_testing-portal-guide/GuidePage";
import En from "../_testing-portal-guide/android/en.mdx";
import Tr from "../_testing-portal-guide/android/tr.mdx";
import De from "../_testing-portal-guide/android/de.mdx";
import Fr from "../_testing-portal-guide/android/fr.mdx";

// Testing Portal guide for Android testers: /static/testing-portal-guide/android?lang=<en|tr|de|fr>.
// The iOS guide is in ios.js.
const LANGUAGES = [
  {
    code: "en",
    Content: En,
    title: "Testing Portal Guide for Android Testers",
    description:
      "Learn how to open the Testing Portal, sign in, find a shared version, and install it on your Android phone or tablet.",
  },
  {
    code: "tr",
    Content: Tr,
    title: "Android Test Kullanıcıları için Testing Portal Rehberi",
    description:
      "Testing Portal'ı açmayı, giriş yapmayı, paylaşılan bir sürümü bulmayı ve Android telefonunuza ya da tabletinize yüklemeyi öğrenin.",
  },
  {
    code: "de",
    Content: De,
    title: "Testing Portal-Anleitung für Android-Tester",
    description:
      "Erfahren Sie, wie Sie das Testing Portal öffnen, sich anmelden, eine geteilte Version finden und auf Ihrem Android-Smartphone oder -Tablet installieren.",
  },
  {
    code: "fr",
    Content: Fr,
    title: "Guide du Testing Portal pour les testeurs Android",
    description:
      "Découvrez comment ouvrir le Testing Portal, vous connecter, trouver une version partagée et l'installer sur votre téléphone ou tablette Android.",
  },
];

export default function TestingPortalGuideAndroid() {
  return <GuidePage languages={LANGUAGES} />;
}
