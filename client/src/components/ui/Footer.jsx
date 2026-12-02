const Footer = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} MemberHub. All rights reserved.</p>
        <p>Built with the MERN stack & MongoDB Atlas</p>
      </div>
    </footer>
  );
};

export default Footer;