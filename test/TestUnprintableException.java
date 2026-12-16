import java.io.PrintStream;
import java.io.PrintWriter;

public class TestUnprintableException extends RuntimeException {
  public TestUnprintableException() {
    super("unprintable");
  }

  @Override
  public void printStackTrace(PrintWriter s) {
    throw new IllegalStateException("printStackTrace failed");
  }

  @Override
  public void printStackTrace(PrintStream s) {
    throw new IllegalStateException("printStackTrace failed");
  }

  public static void throwIt() {
    throw new TestUnprintableException();
  }
}
