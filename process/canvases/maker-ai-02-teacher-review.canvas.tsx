import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useState,
} from "cursor/canvas";

type Tab = "round3" | "remain" | "files";

export default function MakerAi02TeacherReview() {
  const [tab, setTab] = useState<Tab>("round3");

  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H1>02 教师手册 · 三路对抗审查</H1>
        <Text tone="secondary">
          第三轮家长、学生、老师都判定通过。02 可以交给老师和代课老师使用。下一份开始做 01。
        </Text>
      </Stack>

      <Row gap={16} wrap>
        <Stat value="通过" label="第三轮家长" tone="success" />
        <Stat value="通过" label="第三轮学生" tone="success" />
        <Stat value="通过" label="第三轮老师" tone="success" />
        <Stat value="10 页" label="现行 PDF" />
      </Row>

      <Row gap={8} wrap>
        <Pill active={tab === "round3"} onClick={() => setTab("round3")}>
          第三轮结论
        </Pill>
        <Pill active={tab === "remain"} onClick={() => setTab("remain")}>
          未阻断残留
        </Pill>
        <Pill active={tab === "files"} onClick={() => setTab("files")}>
          现行文件
        </Pill>
      </Row>

      {tab === "round3" && <Round3 />}
      {tab === "remain" && <Remain />}
      {tab === "files" && <Files />}
    </Stack>
  );
}

function Round3() {
  return (
    <Stack gap={16}>
      <Callout tone="success" title="第三轮三路都通过">
        作业仍归学生。课上已过关后，当晚作业失败不改回 0。代课老师可以按 120 分钟表收作业、互试、问网页决定、做第 7 天展示前补试和判结业。
      </Callout>
      <Grid columns={3} gap={12}>
        <Card>
          <CardHeader>家长 · 通过</CardHeader>
          <CardBody>
            <Text>没有把每晚试用、改作品、打分或交回条写成家长任务。第 5 晚 30 分钟只够补成片，也不等于家长必须当晚试用。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>学生 · 通过</CardHeader>
          <CardBody>
            <Text>过关、作业、分享、小测和结业仍与 03、05 同一把尺子。示范换另一道题，制作时间仍够学生自己做。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>老师 · 通过</CardHeader>
          <CardBody>
            <Text>第 2 次课 23–29 分钟单独问网页 3 块决定。第 7 天 28–36 分钟单独做展示前补试。12 个案例都能按 02 加 05 得到同一结果。</Text>
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

function Remain() {
  return (
    <Stack gap={16}>
      <Callout tone="info" title="这些残留没有改变本轮通过结论">
        完成、打分、结业仍以 05 为准。课堂顺序以 02 为准。
      </Callout>
      <Table
        headers={["来源", "残留", "为何未阻断"]}
        rows={[
          ["老师", "第 08 页仍留有“88 分钟之后”旧说法", "时间表最后一档已是 96–120，并写明不能代替 28–36 补试"],
          ["老师 / 学生", "第 7 天展示前补试只有 8 分钟", "补不完则保持未判定，结业先暂缓，不会直接改记过关"],
          ["学生", "第 2 天用 6 分钟问 16 人网页决定，现场偏紧", "分钟已经给出，过关线仍是说不出 3 块自己决定则记 0"],
          ["家长", "结业仍要 4 次有效原话，家长可能感到压力", "试用者不必是家长；家长拒绝试用，不算孩子没完成作业"],
        ]}
      />
    </Stack>
  );
}

function Files() {
  return (
    <Stack gap={16}>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/02_教师手册.html`</Text>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/02_教师手册.pdf`</Text>
      <Divider />
      <Text tone="secondary">制作顺序：02 已通过，接着做 01 主课件。</Text>
    </Stack>
  );
}
