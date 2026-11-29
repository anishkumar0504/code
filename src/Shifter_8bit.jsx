const EXT = "jpeg";
const NAMES = [1, 2, 3, 4].map((n) => `Shifter_8bit_${n}.${EXT}`);

const CODE = `\`timescale 1ns/1ps
module shifter8 (
  input  wire [7:0] d,
  input  wire [2:0] amt,
  input  wire [1:0] mode,   // 00 SLL, 01 SRL, 10 SRA, 11 ROR
  output reg  [7:0] y
);
  wire [15:0] rot = {d, d} >> amt;

  always @(*) begin
    case (mode)
      2'b00: y = d << amt;
      2'b01: y = d >> amt;
      2'b10: y = $signed(d) >>> amt;
      2'b11: y = rot[7:0];
      default: y = 8'd0;
    endcase
  end
endmodule


\`timescale 1ns/1ps
module tb_shifter8;
  reg  [7:0] d;
  reg  [2:0] amt;
  reg  [1:0] mode;
  wire [7:0] y;
  reg  [7:0] exp;
  integer i, k, errors;

  shifter8 dut (.d(d), .amt(amt), .mode(mode), .y(y));

  initial begin
    $fsdbDumpfile("shifter8.fsdb");
    $fsdbDumpvars(0, tb_shifter8);
  end

  initial begin
    errors = 0;
    // all mode, amt, d combinations
    for (i = 0; i < 8192; i = i + 1) begin
      {mode, amt, d} = i;
      #5;
      // reference model: move one bit at a time
      exp = d;
      for (k = 0; k < amt; k = k + 1) begin
        case (mode)
          2'd0: exp = {exp[6:0], 1'b0};
          2'd1: exp = {1'b0, exp[7:1]};
          2'd2: exp = {exp[7], exp[7:1]};
          2'd3: exp = {exp[0], exp[7:1]};
        endcase
      end
      if (y !== exp) begin
        errors = errors + 1;
        $display("FAIL mode=%0d amt=%0d d=%b y=%b exp=%b", mode, amt, d, y, exp);
      end
    end
    $display("Test done, errors = %0d", errors);
    $finish;
  end
endmodule
`;

export default function Shifter_8bit() {
  return (
    <div style={styles.page}>
      <details style={styles.details}>
        <summary style={styles.summary}>Shifter_8bit_1/2/3/4</summary>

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