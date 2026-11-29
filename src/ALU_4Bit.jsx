const EXT = "jpeg";
const NAMES = [1, 2, 3, 4].map((n) => `ALU_4bit_${n}.${EXT}`);

const CODE = `\`timescale 1ns/1ps
module alu4 (
  input  wire [3:0] a, b,
  input  wire [2:0] op,
  output reg  [3:0] y,
  output reg        carry,   // for SUB: 1 = borrow
  output wire       zero
);
  always @(*) begin
    carry = 1'b0;
    case (op)
      3'b000: {carry, y} = a + b;   // ADD
      3'b001: {carry, y} = a - b;   // SUB
      3'b010: y = a & b;            // AND
      3'b011: y = a | b;            // OR
      3'b100: y = a ^ b;            // XOR
      3'b101: y = ~a;               // NOT
      3'b110: y = a << 1;           // shift left
      3'b111: y = a >> 1;           // shift right
      default: y = 4'b0000;
    endcase
  end
  assign zero = (y == 4'b0000);
endmodule

\`timescale 1ns/1ps
module tb_alu4;
  reg  [3:0] a, b;
  reg  [2:0] op;
  wire [3:0] y;
  wire       carry, zero;
  reg  [4:0] exp;
  integer i, errors;

  alu4 dut (.a(a), .b(b), .op(op), .y(y), .carry(carry), .zero(zero));

  initial begin
    $fsdbDumpfile("alu4.fsdb");
    $fsdbDumpvars(0, tb_alu4);
  end

  initial begin
    errors = 0;
    // all op, a, b combinations
    for (i = 0; i < 2048; i = i + 1) begin
      {op, a, b} = i;
      #5;
      case (op)
        3'd0: exp = a + b;
        3'd1: exp = a - b;
        3'd2: exp = {1'b0, a & b};
        3'd3: exp = {1'b0, a | b};
        3'd4: exp = {1'b0, a ^ b};
        3'd5: exp = {1'b0, ~a};
        3'd6: exp = {1'b0, a[2:0], 1'b0};
        3'd7: exp = {2'b00, a[3:1]};
      endcase
      if ({carry, y} !== exp || zero !== (exp[3:0] == 0)) begin
        errors = errors + 1;
        $display("FAIL op=%0d a=%0d b=%0d y=%0d", op, a, b, y);
      end
    end
    $display("Test done, errors = %0d", errors);
    $finish;
  end
endmodule
`;

export default function ALU_4Bit() {
  return (
    <div style={styles.page}>
      <details style={styles.details}>
        <summary style={styles.summary}>ALU_4bit_1/2/3/4</summary>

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