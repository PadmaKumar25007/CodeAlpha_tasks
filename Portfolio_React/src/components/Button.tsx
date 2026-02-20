interface Btnprops {
  content: string;
  link: string;
};
const Button = ({content, link}: Btnprops) => {
  return (
    <button className="
    bg-black text-white
    px-7 py-3
    rounded-xl
    border-2 border-red-600
    font-semibold
    shadow-[0_0_15px_#ff0000,0_0_30px_#ff0000]
    transition-all duration-300
    hover:shadow-[0_0_25px_#ff0000,0_0_50px_#ff0000]
    hover:scale-105
">
    <a href={link}>{content}</a>
</button>
  )
}

export default Button