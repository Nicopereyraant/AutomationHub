// Exercise the static library and the course practice page in Chromium.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const vm = require("node:vm");
const { chromium } = require("playwright");

(async () => {
  const root=path.join(__dirname,'..');
  const server=http.createServer((req,res)=>{
    const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
    const type={'.css':'text/css','.js':'text/javascript','.html':'text/html'}[path.extname(name)];
    if(!type || !/^[a-z0-9/-]+\.(js|css|html)$/.test(name) || !fs.existsSync(path.join(root,name))){
      res.writeHead(404);return res.end();
    }
    res.writeHead(200,{'Content-Type':type+'; charset=utf-8'});
    res.end(fs.readFileSync(path.join(root,name)));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${server.address().port}/n8n-cheatsheet.html`;
  const practiceURL = url.replace("n8n-cheatsheet", "n8n-practica");
  let browser;
  try {
    browser = await chromium.launch({
      headless: true,
      ...(process.env.CHROMIUM_PATH
        ? { executablePath: process.env.CHROMIUM_PATH }
        : {}),
    });
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    // Keep the suite independent of the external font service.
    await page.route("https://fonts.googleapis.com/**", (route) =>
      route.abort(),
    );
    await page.goto(url);
    assert.equal(await page.locator(".card").count(), 53);
    assert.equal(await page.locator(".hero,.view-tab,#modalExamples,#view-quiz,#view-lab,#view-examples").count(), 0);
    await page.keyboard.press("/");
    assert.equal(await page.evaluate(()=>document.activeElement.id),"searchInput");
    await page.locator("#searchInput").fill("paginacion");
    assert.ok(
      (await page.locator(".card").count()) > 0,
      "accent-insensitive operation search",
    );
    await page.locator("#searchInput").fill("un-nodo-inexistente");
    assert.equal(await page.locator(".card").count(), 0);
    assert.equal(await page.locator("#emptyState").isVisible(), true);
    await page.locator("#clearFilters").click();
    await page.locator('[data-category="ai"]').click();
    assert.equal(await page.locator(".card").count(), 7);
    await page.locator('[data-category="all"]').click();

    // Dialog keyboard behavior and state changes must preserve a useful focus target.
    await page.locator('[data-open="0"]').focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#nodeDialog").isVisible(), true);
    await page.locator("#modalFavorite").click();
    await page.locator("#modalMastered").click();
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#nodeDialog").isVisible(), false);
    await page.waitForFunction(
      () => document.activeElement.dataset.open === "0",
    );
    await page.locator("#studyFilter").selectOption("favorites");
    assert.equal(await page.locator(".card").count(), 1);
    await page.reload();
    assert.equal(
      await page.locator('[data-favorite="0"]').getAttribute("aria-pressed"),
      "true",
    );
    assert.equal(await page.locator("#masteredCount").textContent(), "1");
    await page.locator("#studyFilter").selectOption("pending");
    assert.equal(await page.locator(".card").count(), 52);

    await page.goto(practiceURL + "#lab");
    assert.equal(
      await page.locator("#missionTechnical pre").first().isVisible(),
      false,
    );
    assert.equal(await page.locator("#missionConfig").isVisible(), false);
    await page
      .locator("#missionNodes")
      .getByRole("button", { name: "Filter", exact: true })
      .click();
    assert.match(
      await page.locator("#missionNodeFeedback").textContent(),
      /descartaría/,
    );
    assert.equal(await page.locator("#missionConfig").isVisible(), false);
    await page
      .locator("#missionNodes")
      .getByRole("button", { name: "IF", exact: true })
      .click();
    await page.locator("#missionExpected").selectOption("true");
    await page.locator("#missionField").selectOption("name");
    await page.locator("#missionType").selectOption("number");
    await page.locator("#missionOperator").selectOption("gt");
    await page.locator("#missionThreshold").fill("70");
    const executeRule = page.getByRole("button", { name: "Ejecutar la regla" });
    await executeRule.click();
    assert.match(
      await page.locator("#missionResult").textContent(),
      /Elegiste name/,
    );
    await page.locator("#missionField").selectOption("score");
    await page.locator("#missionType").selectOption("string");
    await executeRule.click();
    assert.match(
      await page.locator("#missionResult").textContent(),
      /Elegí Number/,
    );
    await page.locator("#missionType").selectOption("number");
    await executeRule.click();
    assert.match(
      await page.locator("#missionResult").textContent(),
      /Carla queda en false.*no coincidió/,
    );
    assert.equal(await page.locator("#missionTransfer").isVisible(), false);
    assert.deepEqual(
      await page
        .locator('[data-mission-branch="false"] li strong')
        .allTextContents(),
      ["Bruno", "Carla"],
    );
    await page.locator("#missionOperator").selectOption("gte");
    assert.equal(
      await page.locator("[data-mission-branch]").count(),
      0,
      "changing a rule clears stale output",
    );
    await executeRule.click();
    assert.match(
      await page.locator("#missionResult").textContent(),
      /Misión resuelta/,
    );
    assert.deepEqual(
      await page
        .locator('[data-mission-branch="true"] li strong')
        .allTextContents(),
      ["Ana", "Carla"],
    );
    await page.locator("#missionTechnical summary").click();
    const missionOutput = JSON.parse(
      await page.locator("#missionOutput").textContent(),
    );
    assert.equal(missionOutput.condicion.valor, 70);
    assert.equal(missionOutput.salidas.false.length, 1);

    const [starterDownload] = await Promise.all([
      page.waitForEvent("download"),
      page.locator("#missionDownload").click(),
    ]);
    assert.equal(starterDownload.suggestedFilename(), "n8n-mision-leads.json");
    const starter = JSON.parse(
      fs.readFileSync(await starterDownload.path(), "utf8"),
    );
    assert.equal(starter.active, false);
    assert.deepEqual(
      starter.nodes.map(({ type }) => type),
      ["n8n-nodes-base.manualTrigger", "n8n-nodes-base.code"],
    );
    assert.equal(
      starter.connections["Manual Trigger"].main[0][0].node,
      starter.nodes[1].name,
    );
    const seed = vm.runInNewContext(
      "(function () {" + starter.nodes[1].parameters.jsCode + "})()",
    );
    assert.equal(
      JSON.stringify(seed),
      JSON.stringify(
        JSON.parse(await page.locator("#missionInput").textContent()),
      ),
    );
    await page.locator("#resetMission").click();
    assert.equal(await page.locator("#missionConfig").isVisible(), false);
    assert.equal(await page.locator("#missionTransfer").isVisible(), false);
    await page.locator('[data-lab-mode="free"]').click();
    assert.equal(await page.locator("#labInput").isVisible(), false);
    assert.equal(await page.locator(".lab-node svg").count(), 3);
    const branch = (value) => page.locator('[data-lab-branch="' + value + '"]');
    const names = (value) =>
      branch(value).locator("li strong").allTextContents();
    assert.deepEqual(await names(true), ["Ana", "Carla"]);
    assert.deepEqual(await names(false), ["Bruno"]);
    await page.locator("#labOperator").selectOption("gt");
    assert.deepEqual(await names(true), ["Ana"]);
    assert.match(await branch(false).textContent(), /Carla70 > 70 · no cumple/);
    await page
      .locator('#labLeads [data-lead="1"] [data-field="score"]')
      .fill("90");
    assert.deepEqual(await names(true), ["Ana", "Bruno"]);
    await page.locator("#threshold").fill("90");
    assert.deepEqual(await names(true), []);
    await page.locator("#threshold").fill("101");
    assert.match(
      await page.locator("#labError").textContent(),
      /entre 0 y 100/,
    );
    assert.equal(await page.locator("[data-lab-branch]").count(), 0);
    await page.locator("#resetLab").click();

    await page.locator('[data-step="1"]').click();
    assert.match(
      await page.locator("#labVisual").textContent(),
      /ANA@EJEMPLO\.COM.*→.*ana@ejemplo\.com/,
    );
    await page.locator('[data-sample="missing"]').click();
    assert.match(
      await page.locator("#labVisual").textContent(),
      /Puntaje Sin valor → 0/,
    );
    await page.locator('[data-sample="empty"]').click();
    assert.match(
      await page.locator("#labLeads").textContent(),
      /Todavía no hay leads/,
    );
    await page.locator("#addLead").click();
    assert.ok(
      await page
        .locator('[data-field="name"]')
        .evaluate((input) => input === document.activeElement),
    );
    await page.locator('[data-field="name"]').fill("Eva");
    await page.locator('[data-field="email"]').fill(" EVA@EXAMPLE.COM ");
    await page.locator('[data-field="score"]').fill("70");
    await page.locator('[data-step="2"]').click();
    assert.deepEqual(await names(true), ["Eva"]);
    await page.locator("#labTechnical summary").click();
    const result = JSON.parse(await page.locator("#labOutput").textContent());
    assert.equal(result.true[0].json.email, "eva@example.com");

    for (const invalid of [
      "not json",
      "{}",
      '[{"json":{"score":"85"}}]',
      '[{"json":{"email":4}}]',
      "[null]",
    ]) {
      await page.locator("#labInput").fill(invalid);
      await page.locator("#runLab").click();
      assert.equal(await page.locator("#labJsonError").isVisible(), true);
      assert.deepEqual(
        await names(true),
        ["Eva"],
        "invalid drafts preserve the visual exercise",
      );
    }
    await page
      .locator("#labInput")
      .fill(
        '[{"json":{"name":"<img src=x onerror=alert(1)>","score":85,"campaign":"test"}}]',
      );
    await page.locator("#runLab").click();
    assert.equal(await page.locator("#labJsonError").isVisible(), false);
    assert.equal(
      await page.locator("#labVisual img").count(),
      0,
      "user input is rendered as text",
    );
    assert.deepEqual(await names(true), ["<img src=x onerror=alert(1)>"]);
    await page.locator('[data-field="name"]').fill("Nora");
    assert.equal(
      JSON.parse(await page.locator("#labInput").inputValue())[0].json.campaign,
      "test",
    );
    await page.locator("[data-remove-lead]").click();
    assert.deepEqual(await names(true), []);
    await page.locator("#labTechnical summary").click();

    await page.evaluate(() => {
      const key = "automationhub.n8n.learning.v1";
      const saved = JSON.parse(localStorage.getItem(key));
      localStorage.setItem(
        key,
        JSON.stringify({ ...saved, solved: ["items"], tasks: ["0-0"] }),
      );
    });
    await page.reload();
    await page.locator('.view-tab[data-view="quiz"]').click();
    assert.equal(await page.locator("#quizCount").textContent(), "1/30");
    assert.equal(await page.locator("[data-quiz-level]").count(), 3);
    assert.equal(await page.locator("#submitQuiz").isDisabled(), true);
    await page.locator('[data-answer="0"]').click();
    await page.locator('[data-answer="1"]').click();
    await page.locator("#quizNext").click();
    await page.reload();
    assert.equal(
      await page.locator("#quizSummary").textContent(),
      "1/10 respondidas",
    );
    assert.equal(await page.locator("#quizFeedback").count(), 0);
    await page.locator('[data-question="0"]').click();
    assert.equal(
      await page.locator('[data-answer="1"]').getAttribute("aria-pressed"),
      "true",
    );

    const solutions = {
      low: [1, 1, 0, 2, 2, 1, 0, 0, 1, 2],
      mid: [2, 0, 1, 2, 1, 0, 0, 2, 0, 1],
      high: [1, 0, 2, 1, 0, 2, 1, 0, 2, 1],
    };
    async function fillLevel(level, missingIndex = -1) {
      await page.locator('[data-quiz-level="' + level + '"]').click();
      assert.equal(await page.locator("[data-question]").count(), 10);
      for (const [index, answer] of solutions[level].entries()) {
        await page.locator('[data-question="' + index + '"]').click();
        await page
          .locator(
            '[data-answer="' +
              (index === missingIndex ? (answer + 1) % 3 : answer) +
              '"]',
          )
          .click();
      }
      assert.equal(
        await page.locator("#quizFeedback").count(),
        0,
        "answers are released after submission",
      );
      await page.locator("#submitQuiz").click();
    }
    await fillLevel("low", 1);
    assert.equal(
      await page.locator("#quizSummary").textContent(),
      "9/10 correctas",
    );
    assert.match(
      await page.locator("#quizFeedback").textContent(),
      /Manual Trigger inicia/,
    );
    assert.equal(await page.locator("#quizCount").textContent(), "9/30");
    await page.locator("#retryQuiz").click();
    assert.equal(
      await page.locator("#quizSummary").textContent(),
      "0/10 respondidas",
    );
    assert.equal(
      await page.locator("#quizCount").textContent(),
      "9/30",
      "retries preserve prior progress",
    );
    await fillLevel("low");
    await fillLevel("mid");
    await fillLevel("high");
    assert.equal(await page.locator("#quizCount").textContent(), "30/30");
    await page.reload();
    await page.locator('[data-quiz-level="high"]').click();
    assert.equal(
      await page.locator("#quizSummary").textContent(),
      "10/10 correctas",
    );
    assert.equal(await page.locator("#quizCount").textContent(), "30/30");

    await page.goto(url + "#roadmap");
    await page.waitForURL(practiceURL+"#examples");
    await page.reload();
    assert.equal(await page.locator("#view-examples").isVisible(), true);
    assert.equal(await page.locator('[data-view="roadmap"]').count(), 0);
    assert.equal(await page.locator("#quizCount").textContent(), "30/30");
    await page.click('.hub-links a[href="./n8n-cheatsheet.html"]');
    await page.locator('[data-mastered="1"]').click();
    assert.deepEqual(
      await page.evaluate(
        () =>
          JSON.parse(localStorage.getItem("automationhub.n8n.learning.v1"))
            .tasks,
      ),
      ["0-0"],
    );
    await page.goto(practiceURL + "#examples");
    assert.equal(await page.locator("[data-example]").count(), 9);
    assert.equal(await page.locator("#examplePrev").isDisabled(), true);
    assert.equal(await page.locator("[data-example-step]").count(), 4);
    await page.locator("#exampleNext").click();
    const preparedOrders = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.equal(preparedOrders.length, 1);
    assert.equal(preparedOrders[0].json.pedidos.length, 3);
    assert.deepEqual(
      JSON.parse(await page.locator("#exampleSnippetText").textContent()),
      preparedOrders[0].json,
    );
    await page.locator("#exampleNext").click();
    const splitOrders = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.equal(splitOrders.length, 3);
    await page.locator("#exampleNext").click();
    const branches = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.deepEqual(
      branches.true,
      splitOrders.filter((item) => item.json.pedido.importe >= 10000),
    );
    assert.deepEqual(
      branches.false,
      splitOrders.filter((item) => item.json.pedido.importe < 10000),
    );
    assert.equal(await page.locator("#exampleNext").isDisabled(), true);
    await page.locator("#exampleExercise summary").click();
    assert.match(
      await page.locator("#exampleAnswer").textContent(),
      /incluye la igualdad/,
    );
    await page.locator("#exampleNode").click();
    assert.equal(await page.locator("#modalName").textContent(), "IF");
    await page.keyboard.press("Escape");
    await page.waitForFunction(
      () => document.activeElement.id === "exampleNode",
    );

    // Search and area filters compose, including an empty state with no stale detail.
    await page.locator('[data-example-area="administracion"]').click();
    assert.equal(await page.locator("[data-example]").count(), 2);
    await page.locator("#exampleSearch").fill("inexistente");
    assert.equal(await page.locator("#exampleEmpty").isVisible(), true);
    assert.equal(await page.locator("#exampleDetail").isVisible(), false);
    await page.locator("#clearExampleFilters").click();
    await page.locator("#exampleSearch").fill("facturacion");
    assert.equal(
      await page.locator("[data-example]").count(),
      1,
      "accent-insensitive business search",
    );
    await page.locator("#exampleSearch").fill("");

    await page.locator('[data-example="stock"]').click();
    await page.locator('[data-example-step="2"]').click();
    const inventory = JSON.parse(
      await page.locator("#exampleInput").textContent(),
    );
    const stockBranches = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.deepEqual(
      stockBranches.true,
      inventory.filter((item) => item.json.stock < item.json.minimo),
    );
    assert.deepEqual(
      stockBranches.false,
      inventory.filter((item) => item.json.stock >= item.json.minimo),
    );
    assert.match(
      await page.locator("#exampleBranch").textContent(),
      /Solo true/,
    );

    await page.locator('[data-example="ventas"]').click();
    await page.locator('[data-example-step="3"]').click();
    const paidSales = JSON.parse(
      await page.locator("#exampleInput").textContent(),
    );
    const totalSales = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.ok(paidSales.every((item) => item.json.estado === "pagada"));
    assert.equal(
      totalSales[0].json.sum_importe,
      paidSales.reduce((sum, item) => sum + item.json.importe, 0),
    );

    await page.locator('[data-example="facturas"]').click();
    await page.locator('[data-example-step="2"]').click();
    const invoiceInput = JSON.parse(
      await page.locator("#exampleInput").textContent(),
    );
    const reminders = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.deepEqual(
      reminders,
      invoiceInput.filter(
        (item) =>
          item.json.estado === "pendiente" &&
          item.json.vencimiento < "2026-01-15" &&
          !item.json.recordatorio_enviado,
      ),
    );

    await page.locator('[data-example="soporte"]').click();
    await page.locator('[data-example-step="1"]').click();
    const supportRoutes = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.equal(supportRoutes.soporte.length, 1);
    assert.equal(supportRoutes.facturacion.length, 0);
    assert.equal(supportRoutes.otros.length, 0);
    assert.match(
      await page.locator("#exampleSetup").textContent(),
      /Extra Output/,
    );

    // Every node in every guide links to a real catalogue entry; downloads contain the whole recipe.
    for (const id of [
      "pedidos",
      "leads",
      "stock",
      "ventas",
      "facturas",
      "soporte",
      "errores",
      "reporte-mensual",
      "lotes-subworkflows",
    ]) {
      await page.locator(`[data-example="${id}"]`).click();
      const stepCount = await page.locator("[data-example-step]").count();
      for (let i = 0; i < stepCount; i++) {
        await page.locator(`[data-example-step="${i}"]`).click();
        assert.equal(
          await page
            .locator('[data-example-step][aria-current="step"]')
            .count(),
          1,
        );
        const node = await page
          .locator('[data-example-step="' + i + '"]')
          .getAttribute("data-node");
        assert.equal(
          await page.locator('[data-example-step="' + i + '"] svg').count(),
          1,
          "actual embedded node icon",
        );
        await page.locator("#exampleNode").click();
        assert.equal(await page.locator("#modalName").textContent(), node);
        await page.keyboard.press("Escape");
        assert.ok(
          (await page.locator("#exampleDocs").getAttribute("href")).startsWith(
            "https://docs.n8n.io/integrations/builtin/",
          ),
        );
        JSON.parse(await page.locator("#exampleInput").textContent());
        JSON.parse(await page.locator("#exampleOutput").textContent());
      }
      const downloading = page.waitForEvent("download");
      await page.locator("#downloadExample").click();
      const download = await downloading;
      assert.equal(download.suggestedFilename(), `n8n-ejemplo-${id}.md`);
      const guide = fs.readFileSync(await download.path(), "utf8");
      assert.match(guide, /No es un workflow JSON importable/);
      assert.equal((guide.match(/^### \d+\./gm) || []).length, stepCount);
      assert.ok(
        guide.includes(await page.locator("#exampleName").textContent()),
      );
    }

    await page.locator('[data-example="leads"]').click();
    await page.locator("#exampleToLab").click();
    assert.equal(await page.locator("#view-lab").isVisible(), true);
    const loadedLead = JSON.parse(await page.locator("#labInput").inputValue());
    assert.equal(loadedLead[0].json.email, "ana@cliente.example");
    assert.equal(
      await page.locator('[data-field="email"]').inputValue(),
      "ana@cliente.example",
    );
    assert.deepEqual(await names(true), ["Ana"]);
    assert.equal(
      await page.locator("#quizCount").textContent(),
      "30/30",
      "examples preserve learning progress",
    );

    // The practice page can still open a relevant node detail and filter its cases.
    await page.click('[data-view="examples"]');
    await page.click('[data-example="leads"]');
    await page.click('[data-example-step="0"]');
    await page.click('#exampleNode');
    await page.locator("#modalExamples").click();
    await page.waitForFunction(
      () => document.getElementById("exampleSearch").value === "Webhook",
    );
    assert.equal(await page.locator("#nodeDialog").isVisible(), false);
    assert.equal(await page.locator("#exampleSearch").inputValue(), "Webhook");
    assert.equal(await page.locator("[data-example]").count(), 1);
    await page.locator("#exampleSearch").fill("");
    await page.reload();
    assert.equal(await page.locator("#view-examples").isVisible(), true);
    assert.equal(await page.locator("[data-example]").count(), 9);

    // The monthly resolver changes real paths in the illustration while preserving a canonical contract.
    await page.locator('[data-example="reporte-mensual"]').click();
    assert.equal(await page.locator("#monthlyControls").isVisible(), true);
    assert.equal(
      await page.locator('[data-step-key$="-create"]').count(),
      2,
      "only month and report are created in the default case",
    );
    await page.locator('[data-step-key="year-search"]').click();
    assert.match(
      await page.locator("#exampleSetup").textContent(),
      /Always Output Data/,
    );
    assert.match(
      await page.locator("#exampleSetup").textContent(),
      /demo-proceso/,
    );
    await page.locator('[data-step-key="month-search"]').click();
    assert.match(
      await page.locator("#exampleSetup").textContent(),
      /demo-year-existing/,
    );
    await page.locator('[data-step-key="report-create"]').click();
    assert.match(
      await page.locator("#exampleSetup").textContent(),
      /Same Folder/,
    );
    await page.locator('[data-step-key="report-set"]').click();
    let reportContext = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    )[0].json;
    assert.equal(reportContext.yearFolderId, "demo-year-existing");
    assert.equal(reportContext.monthFolderId, "demo-month-created");
    assert.equal(reportContext.reportId, "demo-report-created");
    assert.equal(reportContext.runId, "ventas-2026-10");

    await page.locator('[data-monthly-preset="existing"]').click();
    assert.equal(
      await page.locator('[data-step-key$="-create"]').count(),
      0,
      "existing report never copies the template",
    );
    await page.locator('[data-step-key="report-set"]').click();
    reportContext = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    )[0].json;
    assert.equal(reportContext.reportId, "demo-report-existing");
    assert.equal(reportContext.monthFolderId, "demo-month-existing");
    await page.locator('[data-monthly-preset="new"]').click();
    assert.equal(await page.locator('[data-step-key$="-create"]').count(), 3);
    assert.equal(await page.locator("#monthlyMonth").isDisabled(), true);
    assert.equal(await page.locator("#monthlyReport").isDisabled(), true);
    await page.locator('[data-step-key="year-search"]').click();
    assert.deepEqual(
      JSON.parse(await page.locator("#exampleOutput").textContent()),
      [{ json: {} }],
    );
    await page.locator('[data-step-key="year-normalize"]').click();
    const normalizer = await page.locator("#exampleSnippetText").textContent();
    const normalizeFiles = (files) =>
      vm.runInNewContext("(function(){" + normalizer + "})()", {
        $input: { all: () => files },
        $: () => ({ first: () => ({ json: { runId: "fixture-run" } }) }),
      });
    assert.equal(normalizeFiles([{ json: {} }])[0].json.candidateId, null);
    assert.equal(
      normalizeFiles([{ json: { id: "one" } }])[0].json.candidateId,
      "one",
    );
    assert.equal(
      normalizeFiles([{ json: { id: "one" } }])[0].json.runId,
      "fixture-run",
    );
    assert.throws(
      () => normalizeFiles([{ json: { id: "one" } }, { json: { id: "two" } }]),
      /Nombre duplicado/,
    );
    await page.locator('[data-step-key="year-if"]').click();
    assert.equal(
      JSON.parse(await page.locator("#exampleOutput").textContent()).true
        .length,
      0,
    );

    await page.locator('[data-monthly-preset="existing"]').click();
    await page.locator('[data-step-key="query"]').click();
    assert.equal(
      await page.locator('[data-step-key="query"]').getAttribute("data-node"),
      "Google BigQuery",
    );
    await page.locator("#monthlySource").selectOption("sql");
    assert.equal(
      await page
        .locator('[data-step-key="query"][aria-current="step"]')
        .count(),
      1,
      "selection follows the same logical step",
    );
    assert.equal(
      await page.locator('[data-step-key="query"]').getAttribute("data-node"),
      "Postgres / MySQL",
    );
    assert.match(
      await page.locator("#exampleSnippetText").textContent(),
      /\$1::date/,
    );
    await page.locator("#monthlySource").selectOption("bigquery");
    await page.locator('[data-step-key="map"]').click();
    const expectedReport = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    await page.locator('[data-step-key="verify"]').click();
    const verifySnippet = await page
      .locator("#exampleSnippetText")
      .textContent();
    const verifyReport = (rows) =>
      vm.runInNewContext("(function(){" + verifySnippet + "})()", {
        $input: { all: () => rows },
        $: (name) => ({
          all: () => expectedReport,
          first: () => ({ json: { reportId: "fixture-report" } }),
        }),
      })[0].json;
    assert.equal(verifyReport(expectedReport).verified, true);
    assert.equal(verifyReport(expectedReport.slice(0, 2)).verified, false);
    assert.equal(
      verifyReport([...expectedReport, expectedReport[0]]).verified,
      false,
    );
    assert.equal(verifyReport([{ json: {} }]).verified, false);
    await page.locator("#monthlyVerified").uncheck();
    assert.equal(
      await page.locator('[data-step-key="email"]').count(),
      0,
      "incomplete reports have no success-email step",
    );
    await page.locator('[data-step-key="confirmed"]').click();
    const unconfirmed = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.equal(unconfirmed.true.length, 0);
    assert.equal(unconfirmed.false[0].json.rowsWritten, 2);
    await page.locator('[data-step-key="stop"]').click();
    assert.equal(
      JSON.parse(await page.locator("#exampleOutput").textContent()).emailSent,
      false,
    );
    await page.locator("#monthlyVerified").check();
    assert.equal(await page.locator('[data-step-key="email"]').count(), 1);
    // Changing an ancestor never leaves an impossible child-folder fixture.
    await page.locator("#monthlyYear").uncheck();
    assert.equal(await page.locator("#monthlyMonth").isChecked(), false);
    assert.equal(await page.locator("#monthlyReport").isChecked(), false);
    await page.locator('[data-monthly-preset="month"]').click();

    await page.locator('[data-example="lotes-subworkflows"]').click();
    await page.locator('[data-step-key="parent-call"]').click();
    const childContract = JSON.parse(
      await page.locator("#exampleInput").textContent(),
    )[0].json;
    assert.equal("rows" in childContract, false);
    assert.ok(
      JSON.stringify(childContract).length < 400,
      "small context across workflow boundary",
    );
    await page.locator('[data-step-key="child-return"]').click();
    const ack = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    )[0].json;
    assert.equal("rows" in ack, false);
    assert.equal(ack.rowsWritten, 2);
    assert.equal(ack.done, false);
    await page.locator('[data-step-key="parent-next"]').click();
    const nextPage = JSON.parse(
      await page.locator("#exampleOutput").textContent(),
    );
    assert.equal(nextPage.true[0].json.pageToken, ack.nextPageToken);
    await page.locator('[data-step-key="parent-confirm"]').click();
    const manifest = JSON.parse(
      await page.locator("#exampleInput").textContent(),
    );
    assert.equal(manifest.confirmedRows, manifest.expectedRows);
    assert.equal(manifest.pendingPages, 0);
    assert.equal(manifest.ambiguousWrites, 0);

    // Batch budget covers both bytes and the total lifetime of a waiting parent.
    assert.equal(await page.locator("#performancePanel").isVisible(), true);
    assert.equal(await page.locator("#budgetBatchCount").textContent(), "200");
    assert.equal(await page.locator("#budgetDuration").textContent(), "599");
    assert.match(
      await page.locator("#budgetAdvice").textContent(),
      /supera el presupuesto/,
    );
    await page.locator("#budgetRows").fill("100");
    await page.locator("#budgetBatch").fill("500");
    assert.equal(await page.locator("#budgetBatchCount").textContent(), "1");
    assert.equal(
      await page.locator("#budgetDuration").textContent(),
      "2",
      "no pause after the last/only batch",
    );
    await page.locator("#budgetPayload").fill("1");
    assert.match(
      await page.locator("#budgetAdvice").textContent(),
      /payload estimado supera/,
    );
    await page.locator("#budgetBatch").fill("0");
    assert.equal(await page.locator("#budgetError").isVisible(), true);
    assert.equal(await page.locator("#budgetResults").isVisible(), false);
    await page.locator("#budgetBatch").fill("10");
    await page.locator("#budgetPause").fill("0");
    assert.equal(await page.locator("#budgetDuration").textContent(), "20");
    assert.equal(await page.locator("#budgetError").isVisible(), false);
    await page.locator("#budgetBatch").fill("1.5");
    assert.equal(await page.locator("#budgetError").isVisible(), true);
    await page.locator("#budgetBatch").fill("500");
    await page.locator("#budgetRows").fill("100000");
    await page.locator("#budgetPause").fill("1");
    await page.locator("#budgetPayload").fill("1024");

    // Inline SVG definitions must never collide across integration logos or repeated nodes.
    const duplicateSvgIds = await page.evaluate(() => {
      const ids = [...document.querySelectorAll("svg [id]")].map((el) => el.id);
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    assert.deepEqual(duplicateSvgIds, []);
    const iconReferencesValid = await page.evaluate(() =>
      [...document.querySelectorAll("svg")].every((svg) => {
        const references = svg.outerHTML.matchAll(/url\(#([^)]+)\)/g);
        return [...references].every((match) =>
          [...svg.querySelectorAll("[id]")].some((el) => el.id === match[1]),
        );
      }),
    );
    assert.equal(iconReferencesValid, true);
    assert.equal(
      await page
        .locator("svg")
        .evaluateAll((icons) =>
          icons.every(
            (svg) =>
              svg.viewBox.baseVal.width > 0 && svg.viewBox.baseVal.height > 0,
          ),
        ),
      true,
      "icons preserve their full artwork when scaled",
    );

    // All four views must fit narrow and wide screens without page overflow.
    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const view of ["library", "lab", "quiz", "examples"]) {
        if (view === "library") await page.goto(url);
        else if (view === "lab") await page.goto(practiceURL + "#lab");
        else await page.locator(`.view-tab[data-view="${view}"]`).click();
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          true,
          `${view} fits ${width}px`,
        );
      }
    }
    // Test each business case at narrow widths as well as the main view shell.
    await page.locator('.view-tab[data-view="examples"]').click();
    for (const width of [320, 375]) {
      await page.setViewportSize({ width, height: 900 });
      for (const id of [
        "pedidos",
        "leads",
        "stock",
        "ventas",
        "facturas",
        "soporte",
        "errores",
        "reporte-mensual",
        "lotes-subworkflows",
      ]) {
        await page.locator(`[data-example="${id}"]`).click();
        await page.locator("#exampleNext").click();
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          true,
          `${id} fits ${width}px`,
        );
      }
    }
    // Reset can be cancelled, then confirmed, and survives a reload.
    page.once("dialog", (dialog) => dialog.dismiss());
    await page.locator("#resetProgress").click();
    assert.equal(await page.locator("#quizCount").textContent(), "30/30");
    page.once("dialog", (dialog) => dialog.accept());
    await page.locator("#resetProgress").click();
    await page.reload();
    assert.equal(await page.locator("#quizCount").textContent(), "0/30");
    await page.goto(url);
    assert.equal(await page.locator("#masteredCount").textContent(), "2");
    page.once("dialog", (dialog) => dialog.accept());
    await page.click("#resetProgress");
    await page.reload();
    assert.equal(await page.locator("#masteredCount").textContent(), "0");
    assert.deepEqual(
      await page.evaluate(
        () =>
          JSON.parse(localStorage.getItem("automationhub.n8n.learning.v1"))
            .tasks,
      ),
      ["0-0"],
    );

    // Blocked or malformed storage must never prevent the application from loading.
    const blocked = await browser.newContext();
    await blocked.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new DOMException("Blocked", "SecurityError");
        },
      });
    });
    const fallback = await blocked.newPage();
    await fallback.goto(url);
    assert.equal(await fallback.locator(".card").count(), 53);
    assert.equal(await fallback.locator("#storageNote").isVisible(), true);
    await fallback.locator('[data-mastered="0"]').click();
    assert.equal(await fallback.locator("#masteredCount").textContent(), "1");
    await blocked.close();
    await page.evaluate(() =>
      localStorage.setItem("automationhub.n8n.learning.v1", "{broken"),
    );
    await page.reload();
    assert.equal(await page.locator("#nodeCount").textContent(), "53");
    assert.deepEqual(errors, []);
    console.log(
      "PASS: catalogue, keyboard dialog, saved progress, guided mission and workflow download, lab branches and validation, all 30 quiz questions, legacy progress, reset, storage fallback, business examples and guide downloads, monthly create/reuse and confirmation, small subworkflow contracts, SVG icons, budget estimation, and responsive layouts.",
    );
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
