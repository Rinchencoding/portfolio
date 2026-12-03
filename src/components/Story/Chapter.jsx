import PropTypes from "prop-types";
import { Eyebrow, Reveal } from "./ui";

// One full-screen chapter. Its centre is the camera stop for this chapter
// (data-journey-stop). Text sits on one side over a soft scrim; the 3D
// landmark is framed on the other side.
const LAYOUT = {
  left: "md:mr-auto md:ml-[7vw] md:w-[min(560px,44vw)]",
  right: "md:ml-auto md:mr-[7vw] md:w-[min(560px,44vw)]",
  center: "md:ml-[7vw] md:w-[min(820px,70vw)]",
  bottom: "md:mx-[7vw] md:w-auto",
};

const SCRIM = {
  left: "md:bg-[linear-gradient(90deg,rgba(6,8,13,0.9)_0%,rgba(6,8,13,0.7)_38%,rgba(6,8,13,0)_68%)]",
  right: "md:bg-[linear-gradient(270deg,rgba(6,8,13,0.9)_0%,rgba(6,8,13,0.7)_38%,rgba(6,8,13,0)_68%)]",
  center: "md:bg-[linear-gradient(0deg,rgba(6,8,13,0.75)_0%,rgba(6,8,13,0)_55%)]",
  bottom: "md:bg-[linear-gradient(0deg,rgba(6,8,13,0.92)_0%,rgba(6,8,13,0.6)_45%,rgba(6,8,13,0)_75%)]",
};

const Chapter = ({ id, number, label, side, title, children, align = "center" }) => (
  <section
    id={id}
    data-journey-stop
    className={`relative flex min-h-[100dvh] flex-col px-5 pb-24 pt-[42dvh] md:px-0 md:py-36 ${
      align === "end" ? "md:justify-end" : "md:justify-center"
    }`}
  >
    <div
      className={`pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(6,8,13,0.94)_0%,rgba(6,8,13,0.86)_55%,rgba(6,8,13,0)_80%)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_82%,transparent_100%)] ${SCRIM[side]}`}
    />
    <div className={`relative w-full ${LAYOUT[side]}`}>
      {number && (
        <Reveal className="mb-8 flex items-center gap-4">
          <span className="font-geistmono text-xs text-[#d9a65a]">{number}</span>
          <span className="h-px w-10 bg-white/20" />
          <Eyebrow>{label}</Eyebrow>
        </Reveal>
      )}
      {title && (
        <Reveal delay={0.05}>
          <h2 className="font-serif text-[2.75rem] leading-[0.98] tracking-[-0.01em] text-[#ece6da] md:text-7xl">{title}</h2>
        </Reveal>
      )}
      <div className="mt-10">{children}</div>
    </div>
  </section>
);

Chapter.propTypes = {
  id: PropTypes.string.isRequired,
  number: PropTypes.string,
  label: PropTypes.string,
  side: PropTypes.oneOf(["left", "right", "center", "bottom"]).isRequired,
  title: PropTypes.node,
  children: PropTypes.node,
  align: PropTypes.oneOf(["center", "end"]),
};

export default Chapter;
