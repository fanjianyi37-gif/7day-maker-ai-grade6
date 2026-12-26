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

type Tab = "round12" | "remain" | "files";

export default function MakerAi05AcceptanceReview() {
  const [tab, setTab] = useState<Tab>("round12");

  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H1>05 验收标准 · 三路对抗审查</H1>
        <Text tone="secondary">
          六年级及以上 · 7 天成果课。第十二轮家长、学生、老师都判定通过。05 可以作为现行完成标准。下一份开始做 04。
        </Text>
      </Stack>

      <Row gap={16} wrap>
        <Stat value="通过" label="第十二轮家长" tone="success" />
        <Stat value="通过" label="第十二轮学生" tone="success" />
        <Stat value="通过" label="第十二轮老师" tone="success" />
        <Stat value="15 页" label="现行 PDF" />
      </Row>

      <Row gap={8} wrap>
        <Pill active={tab === "round12"} onClick={() => setTab("round12")}>
          第十二轮结论
        </Pill>
        <Pill active={tab === "remain"} onClick={() => setTab("remain")}>
          未阻断残留
        </Pill>
        <Pill active={tab === "files"} onClick={() => setTab("files")}>
          现行文件
        </Pill>
      </Row>

      {tab === "round12" && <Round12 />}
      {tab === "remain" && <Remain />}
      {tab === "files" && <Files />}
    </Stack>
  );
}

function Round12() {
  return (
    <Stack gap={16}>
      <Callout tone="success" title="第十二轮三路都通过">
        卡住记 0、只写“挺好玩”记空白未判定，两位老师现在能给出同一分数。第 02 页仍能当学生过关卡。家长仍能判断完成、帮忙边界和须同意事项。
      </Callout>
      <Grid columns={3} gap={12}>
        <Card>
          <CardHeader>家长 · 通过</CardHeader>
          <CardBody>
            <Text>只写“挺好玩”不会被当成过关，也不会被当成 0 分。试用卡住可以判断尚未过关。没有把作业派给家长。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>学生 · 通过</CardHeader>
          <CardBody>
            <Text>第 02 页仍能回答怎样算过关、今晚 30 分钟、还差哪一步。卡住能看出未过关；只写“挺好玩”能看出未判定且不记 0。</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>老师 · 通过</CardHeader>
          <CardBody>
            <Text>卡住夜记 0、只写“挺好玩”记空白未判定。家长代写网页且孩子说不出 3 块是自己决定的，记 0。</Text>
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
        三路都记下了一些中低风险，例如第 02 页字密、第 5 晚缺原话例外、没去请人没有单独写分数。按现行主路径仍能同判。
      </Callout>
      <Table
        headers={["来源", "残留", "为何未阻断"]}
        rows={[
          ["家长", "第 03 页写了挺好玩不记 0，没有直接写未判定", "完成仍要 1 或 2 分且过关写是；未判定表示还没判完"],
          ["学生", "挺好玩规则写在夜表下面的长文里", "整页读完能分开卡住记 0 和挺好玩不记 0"],
          ["老师", "没去请人没有单独写分数", "没人试则空白、未判定；不能接受直接写的缺原话待补"],
        ]}
      />
    </Stack>
  );
}

function Files() {
  return (
    <Stack gap={16}>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/05_验收标准与样例.html`</Text>
      <Text>`/Users/fanjianyi/本地课件/7天成果课_六年级/05_验收标准与样例.pdf`</Text>
      <Divider />
      <Text tone="secondary">制作顺序：05 已通过，接着做 04 家长与开课说明，04 通过后再做 03。</Text>
    </Stack>
  );
}
