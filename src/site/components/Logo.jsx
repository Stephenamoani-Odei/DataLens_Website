import logo from '../../assets/logo.png';
export default function Logo() {
  return <span className="inline-flex items-center gap-2.5"><img src={logo} alt="" className="h-9 w-9 shrink-0 rounded-md bg-white object-contain p-0.5" /><span className="font-heading text-xl font-bold tracking-tight"><span className="text-[#5b4bff]">Data</span><span className="text-[#00c161]">Lens</span></span></span>;
}
