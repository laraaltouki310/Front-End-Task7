const LoginPromoBanner = () => {
  return (
    <div className="hidden lg:flex relative w-1/2 bg-blue-600 text-white items-center justify-center p-16 overflow-hidden rounded-r-[80px]">
      <img
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
        alt="City"
        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/80 to-blue-700/90" />
      <div className="relative z-10 max-w-md text-center">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight">
          Let&apos;s make every day
          <br />
          Meaningful together.
        </h1>
        <p className="mt-4 text-sm text-blue-100">
          &ldquo;Building meaningful experiences together.&rdquo;
        </p>
      </div>
    </div>
  );
};

export default LoginPromoBanner;