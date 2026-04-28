import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useLenis from "../hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

export default function Cinematic(){
  useLenis();
  const hero = useRef();

  useEffect(()=>{
    gsap.to(hero.current,{
      scale:0.85,
      opacity:0.5,
      scrollTrigger:{
        trigger:hero.current,
        start:"top top",
        end:"+=100%",
        scrub:true,
        pin:true
      }
    });
  },[]);

  return (
    <div>
      <section ref={hero} className="h-screen flex items-center justify-center">
        <h1 className="text-5xl">Happiest Weddings</h1>
      </section>
      <section className="h-screen flex items-center justify-center">
        <h2 className="text-3xl">Luxury Experience</h2>
      </section>
    </div>
  )
}
