const EXT = "jpeg";
const NAMES = [1, 2, 3, 4].map((n) => `Updowncounter_${n}.${EXT}`);

const CODE = `\`timescale 1ns/1ps
module updown4 (
  input  wire       clk,
  input  wire       rst_n,   // active-low synchronous reset
  input  wire       up,      // 1 = up, 0 = down
  output reg  [3:0] count
);
  always @(posedge clk) begin
    if (!rst_n)
      count <= 4'd0;
    else if (up)
      count <= count + 4'd1;
    else
      count <= count - 4'd1;
  end
endmodule



\`timescale 1ns/1ps
module tb_updown4;
  reg        clk, rst_n, up;
  wire [3:0] count;
  reg  [3:0] exp;
  integer i, errors;

  updown4 dut (.clk(clk), .rst_n(rst_n), .up(up), .count(count));

  initial clk = 0;
  always #5 clk = ~clk;      // 10 ns period

  initial begin
    $fsdbDumpfile("updown4.fsdb");
    $fsdbDumpvars(0, tb_updown4);
  end

  initial begin
    errors = 0; exp = 0; rst_n = 0; up = 1;
    repeat (2) @(negedge clk);
    if (count !== 0) errors = errors + 1;
    rst_n = 1;

    // 20 cycles up, 20 down (covers wrap-around), then reset
    for (i = 0; i < 45; i = i + 1) begin
      up    = (i < 20);
      rst_n = (i < 40);
      @(negedge clk);
      if (!rst_n)  exp = 0;
      else if (up) exp = exp + 1;
      else         exp = exp - 1;
      if (count !== exp) begin
        errors = errors + 1;
        $display("FAIL t=%0t count=%0d exp=%0d", $time, count, exp);
      end
    end
    $display("Test done, errors = %0d", errors);
    $finish;
  end
endmodule
`;

export default function Updowncounter() {
  return (
    <div style={styles.page}>
      <details style={styles.details}>
        <summary style={styles.summary}>Updowncounter_1/2/3/4</summary>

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