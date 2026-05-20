// Icon components — Phosphor Icons CDN (ph-light weight)
// https://github.com/phosphor-icons/web

const Ico = ({ name, size = 20, style }) => (
  <i className={`ph-light ph-${name}`}
     style={{ fontSize: size, ...style }}
     aria-hidden="true" />
);

/* ── Thematic / content ─────────────────────────────────── */
const IcoSparkle    = ({ size, style }) => <Ico name="sparkle"       size={size} style={style} />;
const IcoAnchor     = ({ size, style }) => <Ico name="anchor"        size={size} style={style} />;
const IcoZap        = ({ size, style }) => <Ico name="lightning"     size={size} style={style} />;
const IcoEye        = ({ size, style }) => <Ico name="eye"           size={size} style={style} />;
const IcoLeaf       = ({ size, style }) => <Ico name="leaf"          size={size} style={style} />;
const IcoHeart      = ({ size, style }) => <Ico name="heart"         size={size} style={style} />;
const IcoCloudRain  = ({ size, style }) => <Ico name="cloud-rain"    size={size} style={style} />;
const IcoHelpCircle = ({ size, style }) => <Ico name="question"      size={size} style={style} />;
const IcoWaves      = ({ size, style }) => <Ico name="waves"         size={size} style={style} />;
const IcoSun        = ({ size, style }) => <Ico name="sun"           size={size} style={style} />;
const IcoStar       = ({ size, style }) => <Ico name="star"          size={size} style={style} />;

/* ── Social / brand ─────────────────────────────────────── */
const IcoInstagram = ({ size, style }) => <Ico name="instagram-logo" size={size} style={style} />;
const IcoFacebook  = ({ size, style }) => <Ico name="facebook-logo"  size={size} style={style} />;
const IcoLinkedin  = ({ size, style }) => <Ico name="linkedin-logo"  size={size} style={style} />;

/* ── UI ─────────────────────────────────────────────────── */
const IcoX           = ({ size, style }) => <Ico name="x"             size={size} style={style} />;
const IcoChevronDown = ({ size, style }) => <Ico name="caret-down"    size={size} style={style} />;
const IcoArrowRight  = ({ size, style }) => <Ico name="caret-right"   size={size} style={style} />;
const IcoMenu        = ({ size, style }) => <Ico name="list"          size={size} style={style} />;
const IcoPhone       = ({ size, style }) => <Ico name="phone"         size={size} style={style} />;
const IcoMail        = ({ size, style }) => <Ico name="envelope"      size={size} style={style} />;
const IcoCheckCircle = ({ size, style }) => <Ico name="check-circle"  size={size} style={style} />;

Object.assign(window, {
  IcoSparkle, IcoAnchor, IcoZap, IcoEye, IcoCheckCircle,
  IcoLeaf, IcoHeart, IcoCloudRain, IcoHelpCircle, IcoWaves,
  IcoSun, IcoArrowRight, IcoX, IcoChevronDown, IcoMenu,
  IcoPhone, IcoInstagram, IcoFacebook, IcoLinkedin, IcoStar,
  IcoMail
});
