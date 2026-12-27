export function Footer() {
  return (
    <footer className="flex justify-center pt-10 pb-5">
      <p className="text-sm text-gray-500 dark:text-[#a1a1aa]">
        &copy; {Math.max(2027, new Date().getFullYear())} Eric Zhong. All rights
        reserved.
      </p>
    </footer>
  );
}
