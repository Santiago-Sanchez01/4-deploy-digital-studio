import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Process } from "@/components/process";
import { Contact, Footer } from "@/components/footer";

export default function Home() {
  return <div id="inicio"><Header /><main id="main"><Hero /><Services /><Work /><Process /><Contact /></main><Footer /></div>;
}
