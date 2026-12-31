
export default function Card({ icon: Icon, title, description, value, color = 'cyan' }) {
  const colors = {
    cyan: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
    purple: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    green: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#101827] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30">
      <div className={`mb-5 inline-flex rounded-xl border p-3 ${colors[color] || colors.cyan}`}>
        {Icon && <Icon size={23} />}
      </div>

      {value && <p className="mb-2 text-3xl font-bold text-white">{value}</p>}

      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}
