interface ContainerType {
    children: React.ReactNode;
    className: string;
}
const Container = ({ children, className=""}: ContainerType) => {
  return <div className={`${className} container mx-auto px-5 lg:px-0`}>{children}</div>;
};

export default Container;
