export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <strong>Himachal Pradesh University</strong>
          <p>Summer Hill, Shimla – 171005<br />Phone: 0177 283 3555</p>
        </div>
        <div>
          <strong>Alumni Connect</strong>
          <p>One University. All Departments. Every Batch. One Alumni Network.</p>
        </div>
      </div>
      <div className="copy">&copy; {new Date().getFullYear()} Himachal Pradesh University. All rights reserved.</div>
    </footer>
  );
}
