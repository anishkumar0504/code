const EXT = "jpeg";
const NAMES = [1, 2, 3, 4].map((n) => `Mux8x1_${n}.${EXT}`);

const CODE = `\`timescale 1ns/1ps
module mux8x1 (
  input  wire [7:0] d,
  input  wire [2:0] sel,
  output wire       y
);
  assign y = d[sel];
endmodule


\`timescale 1ns/1ps
module tb_mux8x1;
  reg  [7:0] d;
  reg  [2:0] sel;
  wire       y;
  integer i, j, errors;

  mux8x1 dut (.d(d), .sel(sel), .y(y));

  initial begin
    $fsdbDumpfile("mux8x1.fsdb");
    $fsdbDumpvars(0, tb_mux8x1);
  end

  initial begin
    errors = 0;
    // all 256 data values x 8 select values
    for (i = 0; i < 256; i = i + 1) begin
      for (j = 0; j < 8; j = j + 1) begin
        d = i; sel = j;
        #5;
        if (y !== d[j]) begin
          errors = errors + 1;
          $display("FAIL d=%b sel=%0d y=%b", d, sel, y);
        end
      end
    end
    $display("Test done, errors = %0d", errors);
    $finish;
  end
endmodule
`;

export default function Mux8x1() {
  return (
    <div style={styles.page}>
      <details style={styles.details}>
        <summary style={styles.summary}>Mux8x1_1/2/3/4</summary>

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