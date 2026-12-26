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

type Tab = "round4" | "remain" | "files";

export default function MakerAi03WorkbookReview() {
  const [tab, setTab] = useState<Tab>("round4");

  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H1>03 学员成果手册 · 三路对抗审查</H1>
        <Text tone="secondary">
          第四轮家长、学生、老师都判定通过。03 可以发给学生填写。下一份开始做 02。
        </Text>
      </Stack>

      <Row gap={16} wrap>
        <Stat value="通过" label="第四轮家长" tone="success" />
        <Stat value="通过" label="第四轮学生" tone="success" />
        <Stat value="通过" label="第四轮老师" tone="success" />
        <Stat value="10 页" label="现行 PDF" />
      </Row>

      <Row gap={8} wrap>
        <Pill active={tab === "round4"} onClick={() => setTab("round4")}>
          第四轮结论
        </Pill>
        <Pill active={tab === "remain"} onClick={() => setTab("remain")}>
          未阻断残留
        </Pill>
        <Pill active={tab === "files"} onClick={() => setTab("files")}>
          现行文件
        </Pill>
      </Row>

      {tab === "round4" && <Round4 />}
      {tab === "remain" && <Remain />}
      {tab === "files" && <Files />}
    </Stack>
  );
}

function Round4() {
  return (
    <Stack gap={16}>
      <Callout tone="success" title="第四轮三路都通过">
        今晚看第 02 页就能看到安全 7 条。没请人不能把作业填成已完成。第 5 晚请过但没空、和没去请人，可以分开收。
      </Callout>
      <Grid columns={3} gap={12}>
        <Card>
          <CardHeader>家长 · 通过</CardHeader>
          <CardBody>
            <Text>手册仍是孩子自己的。没有把填写、试用、改稿或打分派给家长。家长仍可拒绝试用。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>学生 · 通过</CardHeader>
          <CardBody>
            <Text>今晚看第 02 页就能看到安全 7 条全文。没请人也不能把作业填成已完成。过关线没有比 05 更松。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>老师 · 通过</CardHeader>
          <CardBody>
            <Text>第 5 晚请过且对方没空，可记缺原话待补；没去请人，不能记缺原话待补。收 03 和按 05 打分不会用两套规则。</Text>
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
        03 比 05 写得薄的地方，完成和结业仍回到 05 记录表。
      </Callout>
      <Table
        headers={["来源", "残留", "为何未阻断"]}
        rows={[
          ["学生", "填写锁没写明试用者不能是自己", "手册写请 1 个人、别人试的；作者自己说能用不算"],
          ["家长", "30 分钟只够补成片和没去请人不能写待补并排", "第 02 页已写须先请人；家长仍可拒绝试用"],
          ["老师", "第 07 页待补句比第 02 页短", "第 02 页已能分开收两种第 5 晚案例"],
        ]}
      />
    </Stack>
  );
}

function Files() {
  return (
    <Stack gap={16}>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/03_学员成果手册.html`</Text>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/03_学员成果手册.pdf`</Text>
      <Divider />
      <Text tone="secondary">制作顺序：03 已通过，接着做 02 教师手册。</Text>
    </Stack>
  );
}
