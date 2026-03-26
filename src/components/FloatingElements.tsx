const FloatingElements = () => (
  <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
    <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
    <div className="absolute top-1/3 right-10 w-48 h-48 rounded-full bg-mint/8 blur-3xl" />
    <div className="absolute bottom-20 left-1/4 w-56 h-56 rounded-full bg-accent/5 blur-3xl" />
  </div>
);

export default FloatingElements;
