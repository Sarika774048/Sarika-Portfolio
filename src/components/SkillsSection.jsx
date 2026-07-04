import React, { useRef, useState, useCallback } from 'react';

// Individual 3D Skill Card with mouse-tracking tilt + glow
function SkillCard3D({ name, icon, color, glowColor }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)');
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 30;
    const rotateX = -(y - 0.5) * 30;
    setTransform(`perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08)`);
    setGlowPosition({ x: x * 100, y: y * 100 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTransform('perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)');
    setGlowPosition({ x: 50, y: 50 });
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="skill-card-3d shadow-[0_0_20px_rgba(0,0,0,0.4)]"
      style={{
        transform,
        '--glow-x': `${glowPosition.x}%`,
        '--glow-y': `${glowPosition.y}%`,
        '--skill-color': color,
        '--skill-glow': glowColor,
        transition: 'transform 0.15s ease-out',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Inner glow that follows mouse */}
      <div className="skill-card-glow" />

      {/* Icon */}
      <div className="skill-card-icon text-white/80 group-hover:text-white" style={{ color }}>
        {icon}
      </div>

      {/* Name */}
      <span className="skill-card-name merriweather-small">{name}</span>

      {/* Bottom accent line */}
      <div className="skill-card-accent" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
    </div>
  );
}

// Category sub-component
function SkillCategory({ title, subtitle, skills, accentColor }) {
  return (
    <div className="skill-category">
      <div className="skill-category-header">
        <div className="skill-category-dot" style={{ backgroundColor: accentColor, color: accentColor }} />
        <div>
          <h3 className="skill-category-title font-davinci text-2xl md:text-3xl">{title}</h3>
          <span className="skill-category-subtitle merriweather-small">{subtitle}</span>
        </div>
      </div>
      <div className="skill-cards-grid mt-6">
        {skills.map((skill, idx) => (
          <SkillCard3D
            key={idx}
            name={skill.name}
            icon={skill.icon}
            color={skill.color}
            glowColor={skill.glowColor}
          />
        ))}
      </div>
    </div>
  );
}

// SVG Icons for each skill
const JavaIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.762.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-.1218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.929 4.562 0 0 .07-.062.091-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.889 4.832 0 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.189-7.627M9.734 23.924c4.322.277 10.959-.154 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639"/>
  </svg>
);

const SpringIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M21.8537 1.41625C20.3772 3.63563 18.2169 5.27938 15.7294 6.10813C15.4419 4.85063 14.7494 3.71938 13.7581 2.88938C12.7669 2.05938 11.5306 1.57688 10.2431 1.51625C8.75437 1.42 7.28187 1.89875 6.12062 2.86063C4.95937 3.82188 4.19875 5.19375 4 6.68938C1.55562 8.01188 0 10.5519 0 13.3119C0 17.5594 3.44062 21.0006 7.68812 21.0006H8.9C8.51062 20.4381 8.25 19.7906 8.1375 19.1044C8.025 18.4181 8.0625 17.7131 8.25 17.0431L8.39437 16.5431H7.68812C5.27562 16.5431 3.31437 14.5819 3.31437 12.1694C3.31437 10.5919 4.1925 9.15625 5.58 8.42938L6.69375 7.845L6.74625 6.59625C6.7875 5.73563 7.15687 4.92563 7.78312 4.33563C8.40937 3.74563 9.24 3.42188 10.1006 3.42813C10.7044 3.44813 11.2894 3.63125 11.7956 3.95813C12.3019 4.28438 12.7106 4.74188 12.9794 5.28188L13.5394 6.42375L14.7344 6.04563C16.6444 5.44563 18.4069 4.44188 19.9006 3.10313C19.7681 4.60313 19.3087 6.0575 18.5556 7.3625L17.8819 8.53813L19.0581 9.21125C20.04 9.77375 20.7806 10.6831 21.1369 11.7556C21.4937 12.8281 21.4412 13.9919 20.99 15.0281C20.5387 16.0644 19.7212 16.9031 18.6937 17.3756C17.6662 17.8481 16.5006 17.9231 15.4219 17.5856L14.9606 17.4469L14.7187 17.8844C14.0744 19.0506 13.0919 20.0006 11.9044 20.6069L11.4994 20.8119C12.2494 21.1756 13.0694 21.3694 13.9012 21.3819C15.5587 21.3681 17.1469 20.7169 18.3469 19.5569C19.5469 18.3969 20.2537 16.8194 20.3269 15.1631C21.7825 13.8481 22.6556 12.0081 22.7437 10.0406C22.9437 7.06625 22.7437 4.065 21.8537 1.41625ZM10.5006 18.6694C10.5006 19.7306 9.89562 20.6969 8.9625 21.2006C8.76 21.3169 8.5425 21.4062 8.31562 21.4656C7.5375 21.6862 6.70687 21.5531 6.03187 21.1006C5.35687 20.6481 4.9125 19.9244 4.81312 19.1181C4.71375 18.3119 4.96875 17.5013 5.51437 16.8956C6.06 16.2894 6.8475 15.9544 7.66687 15.9694C7.94062 15.9694 8.21437 16.0119 8.475 16.0969C9.6375 16.4569 10.5006 17.4806 10.5006 18.6694Z"/>
  </svg>
);

const ReactIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.31 0-.592.068-.838.182-.856.442-1.197 1.553-.89 3.1.23 1.168.75 2.505 1.478 3.862-1.248.57-2.3 1.21-3.1 1.893-1.124.96-1.654 1.9-1.654 2.63 0 1.526 1.827 2.95 4.666 3.76-.203.87-.317 1.69-.317 2.413 0 1.548.539 2.657 1.393 3.097.245.127.527.182.838.182 1.345 0 3.107-.96 4.888-2.623 1.78 1.653 3.542 2.603 4.887 2.603.31 0 .592-.056.838-.182.856-.44 1.197-1.55.89-3.097-.23-1.167-.75-2.504-1.478-3.862 1.248-.572 2.3-1.212 3.1-1.895 1.124-.958 1.654-1.898 1.654-2.628 0-1.527-1.828-2.95-4.667-3.76.203-.87.317-1.69.317-2.414 0-1.548-.54-2.658-1.393-3.098-.245-.126-.527-.18-.838-.18zM6.12 17.143c-.187-.638-.303-1.314-.35-2.008-.37.22-.72.45-1.05.7-.96.81-1.46 1.55-1.46 2.01 0 .13.06.28.18.42.42.47 1.68.91 3.52 1.08-.37-.56-.66-1.3-.84-2.2zm1.44-8.536c.237-.708.389-1.36.45-1.946.17-1.296-.05-2.07-.41-2.25-.082-.043-.18-.065-.29-.065-1.09 0-2.77 1.08-4.21 2.63-.04.05-.07.09-.1.14 1.07.7 2.73 1.37 4.56 1.49zm8.994 1.06c.07.58.04 1.24-.09 1.94.85-.26 1.6-.57 2.24-.93.96-.57 1.56-1.17 1.56-1.68 0-.44-.62-1.08-1.56-1.68-.18-.1-.37-.21-.58-.3.04.62 0 1.26-.12 1.88-.02.12-.05.24-.08.36-.45.14-.93.27-1.37.42zm-2.334-.185c.55.12 1.08.27 1.59.43.22-.72.37-1.48.43-2.26.02-.27.02-.54.01-.79-.66.24-1.35.54-2.07.91.02.55.03 1.12.04 1.71zM12 8.1c.74.42 1.45.9 2.1 1.45.47-.24.93-.46 1.37-.67-.73-.55-1.54-1.02-2.4-1.42-.37.2-.72.42-1.07.64zm-4.88 7.68c-.58-.62-1.09-1.29-1.53-2-.36.17-.7.36-1.01.56.54.64 1.22 1.22 2.02 1.7.16-.08.33-.17.52-.26zm.78-3.78c-.5 0-.98.01-1.44.04-.24.58-.44 1.15-.6 1.71.49.08 1 .13 1.54.14.22-.66.38-1.29.5-1.89zm4.1 0c.12.6.28 1.23.5 1.89.54-.01 1.05-.06 1.54-.14-.16-.56-.36-1.13-.6-1.71-.46-.03-.94-.04-1.44-.04zm-2.1.02c-.45 0-.87.02-1.28.04-.06.33-.1.67-.13 1 .45.05.93.08 1.41.08s.96-.03 1.41-.08c-.03-.33-.07-.67-.13-1-.41-.02-.83-.04-1.28-.04zm0 2.8c-.55 0-1.08-.04-1.58-.1-.12.52-.21 1.02-.26 1.49.6.11 1.22.17 1.84.17s1.24-.06 1.84-.17c-.05-.47-.14-.97-.26-1.49-.5.06-1.03.1-1.58.1z"/>
  </svg>
);

const JSIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.405-.6-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
  </svg>
);

const HTMLIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.071-.999.066-.777.02-.319H7.541l.028.319.424 4.906h8.53l-.322 3.652-4.203 1.137-4.195-1.137-.286-3.204h2.407l.143 1.624 1.942.527 1.937-.527.217-2.425H8.531z"/>
  </svg>
);

const CSSIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.002l5.355-1.12.905-13.47z"/>
  </svg>
);

const TailwindIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
  </svg>
);

const MySQLIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zM10.037 14.06l-.66 1.485h.005c.24-.476.506-1.035.698-1.485zm2.22 4.635h-.834l-.378-.86h-2.09l-.353.86h-.814c.688-1.594 1.258-2.882 1.71-3.866l.206-.467.255-.578h.882l1.416 4.91zm1.36 0h-.803v-4.91h.804v4.91zm1.89-3.65c.207.053.384.22.536.46.193.305.445.778.755 1.417l.19.38h-.862l-.141-.257c-.372-.724-.645-1.197-.82-1.42-.143-.184-.32-.278-.53-.278h-.138v1.955h-.794v-4.78h.86c.56 0 .97.082 1.225.248.302.198.454.499.454.903 0 .298-.093.555-.279.772-.145.17-.357.296-.636.378v.012c-.004 0 .008-.004.014-.009h-.036zm1.81 3.65v-4.78h.804v4.78h-.804zm2.26 0v-4.78h.804v4.78h-.804zm-3.85-2.595c.207-.048.355-.138.443-.272.107-.157.16-.347.16-.567 0-.246-.07-.428-.21-.549-.154-.13-.38-.196-.676-.196h-.113v1.584h.396zM23.243 13.93a5.724 5.724 0 00-.553-.126c-.21-.038-.397-.06-.56-.06-.373 0-.653.098-.839.293-.178.186-.268.47-.268.848v.377h1.23v.663h-1.23v3.914h-.803v-3.914h-.723v-.663h.723v-.364c0-.54.156-.945.468-1.215.288-.25.7-.373 1.236-.373.202 0 .394.015.576.044.167.027.308.06.423.098l-.1.478"/>
  </svg>
);

const HibernateIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M5.892 0L2 6.946h7.783L13.676 0zm4.8 8.27L6.894 15.07h7.637l3.8-6.8zm4.635 8.544L11.529 24h7.783L23.11 16.814z"/>
  </svg>
);

const GitIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.66 2.66c.644-.219 1.39-.08 1.9.44.714.714.714 1.87 0 2.585-.715.714-1.87.714-2.586 0-.535-.535-.65-1.33-.35-1.965l-2.48-2.48v6.53c.175.086.34.198.477.335.714.714.714 1.87 0 2.586-.714.714-1.87.714-2.587 0-.714-.716-.714-1.872 0-2.586.168-.167.36-.288.57-.374v-6.594c-.21-.085-.4-.207-.57-.375-.535-.536-.65-1.335-.346-1.97l-2.72-2.72L.453 10.93c-.603.605-.603 1.585 0 2.19l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.48c.605-.603.605-1.582 0-2.186"/>
  </svg>
);

const PostmanIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 011.264 0c.347.348.347.914 0 1.262-.347.349-.917.349-1.264 0a.891.891 0 010-1.262zM7.2 12.3l4.272-4.272a.404.404 0 01.563 0l.09.09c.157.157.157.41 0 .563L7.853 12.95l-.654-.65zM9.769 15.15l-1.725-1.724 4.94-4.945.17.17c.36.36.36.947 0 1.307l-3.385 5.193zm-2.82-.2l1.37 1.37-.387.595-1.577-.596.594-1.369zm5.684-3.086l-1.23-1.227 3.67-3.667a.58.58 0 01.818 0l.41.41-3.668 4.484z"/>
  </svg>
);

const DOMIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
  </svg>
);

const RESTIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M7.5 3C4.5 3 2 5.5 2 8.5c0 2 1.1 3.8 2.7 4.7L12 22l7.3-8.8c1.6-.9 2.7-2.7 2.7-4.7C22 5.5 19.5 3 16.5 3c-1.7 0-3.2.8-4.2 2h-.6C10.7 3.8 9.2 3 7.5 3zm0 2c1 0 1.9.5 2.5 1.2l1 1.3h2l1-1.3C14.6 5.5 15.5 5 16.5 5 18.4 5 20 6.6 20 8.5c0 1.3-.7 2.5-1.8 3.1L12 19.1l-6.2-7.5C4.7 11 4 9.8 4 8.5 4 6.6 5.6 5 7.5 5z"/>
  </svg>
);

const JSPIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 3h2v6H7V8zm3 0h2v4l2-4h2l-2 3 2 3h-2l-2-4v4h-2V8zm7 0h2v2h-2v2h2v2h-2v-2h-2v-2h2V8z"/>
  </svg>
);

const VSCodeIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/>
  </svg>
);

const GithubSkillIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const JDBCIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>
  </svg>
);

const ServletsIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
  </svg>
);

const SpringDataJPAIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const SpringSecurityIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const SpringMVCIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

// Full-viewport Skills Section
export default function SkillsSection({ isColorful }) {
  const frontendSkills = [
    { name: 'HTML5', icon: <HTMLIcon />, color: '#f06529', glowColor: 'rgba(240, 101, 41, 0.3)' },
    { name: 'CSS3', icon: <CSSIcon />, color: '#2965f1', glowColor: 'rgba(41, 101, 241, 0.3)' },
    { name: 'JavaScript', icon: <JSIcon />, color: '#f0db4f', glowColor: 'rgba(240, 219, 79, 0.3)' },
    { name: 'React.js', icon: <ReactIcon />, color: '#61dafb', glowColor: 'rgba(97, 218, 251, 0.3)' },
    { name: 'Tailwind CSS', icon: <TailwindIcon />, color: '#38bdf8', glowColor: 'rgba(56, 189, 248, 0.3)' },
    { name: 'DOM', icon: <DOMIcon />, color: '#a78bfa', glowColor: 'rgba(167, 139, 250, 0.3)' },
  ];

  const backendSkills = [
    { name: 'Java', icon: <JavaIcon />, color: '#f89820', glowColor: 'rgba(248, 152, 32, 0.3)' },
    { name: 'JDBC', icon: <JDBCIcon />, color: '#ec4899', glowColor: 'rgba(236, 72, 153, 0.3)' },
    { name: 'Servlets', icon: <ServletsIcon />, color: '#6366f1', glowColor: 'rgba(99, 102, 241, 0.3)' },
    { name: 'JSP', icon: <JSPIcon />, color: '#ef4444', glowColor: 'rgba(239, 68, 68, 0.3)' },
    { name: 'Hibernate', icon: <HibernateIcon />, color: '#bcae79', glowColor: 'rgba(188, 174, 121, 0.3)' },
    { name: 'Spring Boot', icon: <SpringIcon />, color: '#6db33f', glowColor: 'rgba(109, 179, 63, 0.3)' },
    { name: 'Spring Data JPA', icon: <SpringDataJPAIcon />, color: '#14b8a6', glowColor: 'rgba(20, 184, 166, 0.3)' },
    { name: 'Spring Security', icon: <SpringSecurityIcon />, color: '#10b981', glowColor: 'rgba(16, 185, 129, 0.3)' },
    { name: 'Spring MVC', icon: <SpringMVCIcon />, color: '#ec4899', glowColor: 'rgba(236, 72, 153, 0.3)' },
    { name: 'REST APIs', icon: <RESTIcon />, color: '#a855f7', glowColor: 'rgba(168, 85, 247, 0.3)' },
  ];

  const dbToolsSkills = [
    { name: 'MySQL', icon: <MySQLIcon />, color: '#00758f', glowColor: 'rgba(0, 117, 143, 0.3)' },
    { name: 'Git', icon: <GitIcon />, color: '#f05032', glowColor: 'rgba(240, 80, 50, 0.3)' },
    { name: 'GitHub', icon: <GithubSkillIcon />, color: '#e2e8f0', glowColor: 'rgba(226, 232, 240, 0.3)' },
    { name: 'Postman', icon: <PostmanIcon />, color: '#ff6c37', glowColor: 'rgba(255, 108, 55, 0.3)' },
    { name: 'VS Code', icon: <VSCodeIcon />, color: '#007acc', glowColor: 'rgba(0, 122, 204, 0.3)' },
  ];

  return (
    <section
      className="skills-section bg-black/92 text-white tech-grid-pattern-dark relative overflow-hidden"
      id="skills-section"
    >
      {/* Background ambient glows */}
      {isColorful && (
        <>
          <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-[150px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none" />
        </>
      )}

      {/* Section Header */}
      <div className="w-full text-center max-w-5xl mx-auto mb-20 z-10 relative">
        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)] merriweather-small font-bold">
          Section 03 • Technical Arsenal
        </span>
        <h2 className="font-davinci text-4xl md:text-7xl lg:text-[94px] font-medium leading-[0.84] tracking-[-0.85px] uppercase mt-2">
          TECH STACK
        </h2>
        <p className="merriweather-small text-sm text-slate-400 mt-6 max-w-2xl mx-auto leading-relaxed">
          A comprehensive toolkit spanning the full development lifecycle — from pixel-perfect frontends to robust Java-powered backends and optimized database architectures.
        </p>
      </div>

      {/* Skills Categories */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-20 z-10 relative">
        <SkillCategory
          title="Frontend Development"
          subtitle="Building responsive, interactive user interfaces"
          skills={frontendSkills}
          accentColor="#61dafb"
        />
        <SkillCategory
          title="Backend Engineering"
          subtitle="Java-powered server-side architecture & APIs"
          skills={backendSkills}
          accentColor="#6db33f"
        />
        <SkillCategory
          title="Database & DevTools"
          subtitle="Data persistence, version control & API testing"
          skills={dbToolsSkills}
          accentColor="#00758f"
        />
      </div>
    </section>
  );
}
