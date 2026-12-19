// Runs inside a disposable Web Worker. Each evaluation uses a fresh Python namespace.
function pythonWorker() {
  const indexURL = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
  const harness = String.raw`
import io, sys, json, ast, contextlib, traceback

class Output(io.StringIO):
    def write(self, s):
        if self.tell() + len(s) > 16000:
            raise RuntimeError("Demasiada salida. Revisá los bucles.")
        return super().write(s)

def execute(code, data, buf):
    env = {"__name__": "__main__"}
    old = sys.stdin
    sys.stdin = io.StringIO(data + ("\n" if data else ""))
    try:
        with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
            exec(compile(code, "main.py", "exec"), env)
    finally:
        sys.stdin = old
    return env

def counters(cls):
    a,b = cls(),cls()
    a.sumar(2)
    a.sumar(5)
    return a.valor == 7 and b.valor == 0

def service_test(fn):
    items = []
    if fn(items,"crear",{"titulo":" Leer "}) != (201,"Leer"): return False
    resp = fn(items,"listar",{})
    if fn(items,"crear",{"titulo":" "}) != (400,None): return False
    if fn(items,"x",{}) != (400,None): return False
    fn(items,"crear",{"titulo":"Correr"})
    return items == ["Leer","Correr"] and resp == (200,["Leer"])

def run(source, data, check):
    buf = Output()
    try:
        env = execute(source, data, buf)
    except BaseException as e:
        trace = [t for t in traceback.extract_tb(e.__traceback__) if t.filename=="main.py"]
        line = getattr(e,"lineno",None) or (trace[-1].lineno if trace else None)
        return json.dumps(dict(output=buf.getvalue(), error=str(e)[:600], kind=type(e).__name__, line=line))
    out = buf.getvalue().rstrip("\n")
    def replay(code, stdin):
        temp = Output()
        execute(code, stdin, temp)
        return temp.getvalue().rstrip("\n")
    def variant(name, value):
        tree = ast.parse(source)
        for node in tree.body:
            if isinstance(node, ast.Assign) and any(isinstance(t,ast.Name) and t.id==name for t in node.targets):
                node.value = ast.parse(repr(value), mode="eval").body
                break
        return replay(tree,data)
    ok = False
    if check:
        try:
            nodes = list(ast.walk(ast.parse(source)))
            env.update(out=out, variant=variant, branch=lambda n: variant("monto",n),
                again=lambda stdin: replay(source,stdin), counters=counters, service_test=service_test,
                sample=[dict(lista=False),dict(lista=False)],
                has_while=any(isinstance(n,ast.While) for n in nodes),
                has_comp=any(isinstance(n,ast.ListComp) for n in nodes),
                reads_file=any(isinstance(n,ast.Attribute) and n.attr in ("read","readline","readlines") for n in nodes))
            with contextlib.redirect_stdout(Output()), contextlib.redirect_stderr(Output()):
                ok = bool(eval(check, env))
        except BaseException:
            pass
    return json.dumps(dict(output=out, ok=ok))

run(_source, _input, _check)
`;
  async function init(){
    importScripts(indexURL+'pyodide.js');
    const py = await loadPyodide({indexURL});
    self.onmessage = ({data}) => {
      try {
        py.globals.set('_source', data.code);
        py.globals.set('_input', data.stdin);
        py.globals.set('_check', data.check);
        self.postMessage({result:JSON.parse(py.runPython(harness))});
      } catch (e) {
        self.postMessage({failed:true});
      }
    };
    self.postMessage({ready:true});
  }
  init().catch(()=>self.postMessage({failed:true}));
}
