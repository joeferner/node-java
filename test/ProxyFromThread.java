public class ProxyFromThread {
  // Calls r.run() on a new Java thread and waits for it. Returns "ok", or the
  // exception the call threw, so a failing call can't leave the caller waiting.
  public static String run(final RunInterface.Interface0Arg r) throws InterruptedException {
    final String[] result = {"ok"};
    Thread t = new Thread(new Runnable() {
      @Override
      public void run() {
        try {
          r.run();
        } catch (Throwable e) {
          result[0] = e.toString();
        }
      }
    });
    t.start();
    t.join();
    return result[0];
  }
}
