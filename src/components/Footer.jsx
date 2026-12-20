import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-gradient-to-t from-xgreen/10 to-transparent px-5 py-10 text-center text-sm text-slate-300">

      <div className="mb-3 flex flex-wrap justify-center gap-5">
        {[
          ["/histoire", "Histoire"],
          ["/personnages", "Personnages"],
          ["/galerie", "Galerie"],
          ["/quiz", "Quiz"],
          ["/livre-dor", "Livre d’or"],
        ].map(([to, label]) => (
          <Link
            key={to}
            to={to}
            className="transition-colors hover:text-white"
          >
            {label}
          </Link>
        ))}
      </div>

      <p className="mb-2 text-gold">
        🎄 Joyeux Noël 🎁
      </p>

      <p>
        Développé par{" "}
        <b className="text-white">YopaTrevor</b>
      </p>

      <a
        href="mailto:bngbragon43@gmail.com"
        className="transition-colors hover:text-white"
      >
        bngbragon43@gmail.com
      </a>

    </footer>
  );
}