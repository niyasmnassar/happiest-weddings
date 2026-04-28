import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function useLenis(){
  useEffect(()=>{
    const lenis = new Lenis({ smooth:true });
    lenis.on("scroll", ScrollTrigger.update);
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return ()=>lenis.destroy();
  },[]);
}
