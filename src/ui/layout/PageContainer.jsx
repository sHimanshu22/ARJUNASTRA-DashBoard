const PageContainer = ({ children }) => {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[1400px] px-6 lg:px-10 py-6">
        {children}
      </div>
    </div>
  );
};

export default PageContainer;
