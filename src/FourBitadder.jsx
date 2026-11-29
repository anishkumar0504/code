const EXT = "jpeg";
const NAMES = [1, 2, 3, 4].map((n) => `4Bitadder_${n}.${EXT}`);

const CODE = `\`timescale 1ns/1ps
module full_adder (
  input  wire a, b, cin,
  output wire sum, cout
);
  assign sum  = a ^ b ^ cin;
  assign cout = (a & b) | (cin & (a ^ b));
endmodule

module adder4 (
  input  wire [3:0] a, b,
  input  wire       cin,
  output wire [3:0] sum,
  output wire       cout
);
  wire c1, c2, c3;

  full_adder fa0 (.a(a[0]), .b(b[0]), .cin(cin), .sum(sum[0]), .cout(c1));
  full_adder fa1 (.a(a[1]), .b(b[1]), .cin(c1),  .sum(sum[1]), .cout(c2));
  full_adder fa2 (.a(a[2]), .b(b[2]), .cin(c2),  .sum(sum[2]), .cout(c3));
  full_adder fa3 (.a(a[3]), .b(b[3]), .cin(c3),  .sum(sum[3]), .cout(cout));
endmodule


\`timescale 1ns/1ps
module tb_adder4;
  reg  [3:0] a, b;
  reg        cin;
  wire [3:0] sum;
  wire       cout;
  integer i, errors;

  adder4 dut (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));

  initial begin
    $fsdbDumpfile("adder4.fsdb");
    $fsdbDumpvars(0, tb_adder4);
  end

  initial begin
    errors = 0;
    // all 512 input combinations
    for (i = 0; i < 512; i = i + 1) begin
      {cin, a, b} = i;
      #5;
      if ({cout, sum} !== a + b + cin) begin
        errors = errors + 1;
        $display("FAIL a=%0d b=%0d cin=%b result=%0d", a, b, cin, {cout, sum});
      end
    end
    $display("Test done, errors = %0d", errors);
    $finish;
  end
endmodule
`;

export default function FourBitadder() {
  return (
    <div style={styles.page}>
      <details style={styles.details}>
        <summary style={styles.summary}>4Bitadder_1/2/3/4</summary>

        <div style={styles.grid}>
          {NAMES.map((name) => (
            <div key={name} style={styles.cell}>
              <img src={`/${name}`} alt={name} style={styles.img} />
            </div>
          ))}
        </div>
      </details>

      <pre style={styles.pre}>{CODE}</pre>
    </div>
  );
}

const styles = {
  page: {
    background: "#000",
    minHeight: "100vh",
    boxSizing: "border-box",
    padding: 8,
  },
  details: {
    background: "#111",
    color: "#fff",
    borderRadius: 4,
    overflow: "hidden",
  },
  summary: {
    cursor: "pointer",
    padding: "8px 12px",
    fontFamily: "ui-monospace, Menlo, Consolas, monospace",
    fontSize: 13,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 8,
    padding: 8,
  },
  cell: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#000",
    overflow: "hidden",
  },
  img: {
    maxWidth: "100%",
    height: "auto",
    objectFit: "contain",
  },
  pre: {
    margin: "8px 0 0",
    padding: 8,
    boxSizing: "border-box",
    background: "#000",
    color: "#fff",
    textAlign: "left",
    fontFamily: "ui-monospace, Menlo, Consolas, monospace",
    fontSize: 13,
    lineHeight: 1.4,
    whiteSpace: "pre",
    overflowX: "auto",
  },
};