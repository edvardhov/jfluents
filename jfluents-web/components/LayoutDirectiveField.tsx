"use client";

import { Fragment, useId, useMemo } from "react";
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  Button,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  Divider,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  Field,
  Link,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  MessageBar,
  MessageBarBody,
  Nav,
  NavItem,
  Skeleton,
  SkeletonItem,
  SplitButton,
  Tab,
  TabList,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Text,
  Toast,
  ToastBody,
  ToastTitle,
  Toaster,
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  Tree,
  TreeItem,
  TreeItemLayout,
  createTableColumn,
  makeStyles,
  useToastController,
} from "@fluentui/react-components";
import type { TableColumnDefinition } from "@fluentui/react-components";
import { SchemaRenderer } from "@/components/SchemaRenderer";
import {
  parseBreadcrumbItems,
  parseDataGridItems,
  parseMenuItems,
  parseNavItems,
  parseTabItems,
  parseTableColumns,
  parseTableRows,
  parseToolbarItems,
  parseTreeItems,
} from "@/lib/directive-parsers";
import {
  directiveBoolean,
  directiveNumber,
  directiveString,
  directiveStringArray,
  type JsonPath,
  type JsonValue,
  type UiDirective,
} from "@/lib/types";

const useStyles = makeStyles({
  field: {
    marginBottom: "14px",
  },
  tabPanel: {
    paddingTop: "12px",
  },
  treeRoot: {
    maxHeight: "280px",
    overflowY: "auto",
  },
  tableWrap: {
    overflowX: "auto",
  },
  inlineToast: {
    marginTop: "8px",
  },
});

type RowRecord = Record<string, string>;

interface LayoutDirectiveFieldProps {
  control: UiDirective["$ui"];
  directive: UiDirective;
  fieldLabel?: string;
  path: JsonPath;
  onValueChange: (next: JsonValue) => void;
}

function renderTreeNodes(items: ReturnType<typeof parseTreeItems>) {
  return items.map((item) => (
    <TreeItem
      key={item.value}
      itemType={item.children?.length ? "branch" : "leaf"}
      value={item.value}
    >
      <TreeItemLayout>{item.label}</TreeItemLayout>
      {item.children?.length ? (
        <Tree>{renderTreeNodes(item.children)}</Tree>
      ) : null}
    </TreeItem>
  ));
}

function DataGridField({
  directive,
  fieldLabel,
  onValueChange,
}: {
  directive: UiDirective;
  fieldLabel?: string;
  onValueChange: (next: JsonValue) => void;
}) {
  const styles = useStyles();
  const columnDefs = parseTableColumns(directive.columns);
  const items = parseDataGridItems(directive.items);
  const selected = new Set(directiveStringArray(directive.value));

  const columns = useMemo<TableColumnDefinition<RowRecord>[]>(
    () =>
      columnDefs.map((col) =>
        createTableColumn<RowRecord>({
          columnId: col.key,
          compare: (a, b) => (a[col.key] ?? "").localeCompare(b[col.key] ?? ""),
          renderHeaderCell: () => col.label,
          renderCell: (item) => item[col.key] ?? "",
        }),
      ),
    [columnDefs],
  );

  if (columnDefs.length === 0 || items.length === 0) {
    return (
      <Field className={styles.field} label={fieldLabel}>
        <Text>Provide columns and items arrays for DataGrid.</Text>
      </Field>
    );
  }

  return (
    <Field className={styles.field} label={fieldLabel}>
      <div className={styles.tableWrap}>
        <DataGrid
          items={items}
          columns={columns}
          sortable
          selectionMode="multiselect"
          selectedItems={selected}
          getRowId={(item) => items.indexOf(item).toString()}
          onSelectionChange={(_, data) => {
            onValueChange(Array.from(data.selectedItems as Iterable<string>));
          }}
        >
          <DataGridHeader>
            <DataGridRow selectionCell={{ "aria-label": "Select all rows" }}>
              {({ renderHeaderCell }) => (
                <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
              )}
            </DataGridRow>
          </DataGridHeader>
          <DataGridBody<RowRecord>>
            {({ item, rowId }) => (
              <DataGridRow<RowRecord>
                key={rowId}
                selectionCell={{ "aria-label": "Select row" }}
              >
                {({ renderCell }) => (
                  <DataGridCell>{renderCell(item)}</DataGridCell>
                )}
              </DataGridRow>
            )}
          </DataGridBody>
        </DataGrid>
      </div>
    </Field>
  );
}

function ToastField({
  directive,
  fieldLabel,
}: {
  directive: UiDirective;
  fieldLabel?: string;
}) {
  const styles = useStyles();
  const toasterId = useId();
  const { dispatchToast } = useToastController(toasterId);
  const title = directiveString(directive.title, "Notification");
  const body = directiveString(directive.body, directiveString(directive.value));
  const intentRaw = directiveString(directive.intent);
  const intent =
    intentRaw === "success" ||
    intentRaw === "warning" ||
    intentRaw === "error" ||
    intentRaw === "info"
      ? intentRaw
      : "info";
  const triggerLabel = directiveString(directive.triggerLabel, "Show toast");

  return (
    <Field className={styles.field} label={fieldLabel}>
      <Button
        appearance="primary"
        onClick={() =>
          dispatchToast(
            <Toast>
              <ToastTitle>{title}</ToastTitle>
              <ToastBody>{body}</ToastBody>
            </Toast>,
            { intent, timeout: 4000 },
          )
        }
      >
        {triggerLabel}
      </Button>
      <div className={styles.inlineToast}>
        <MessageBar intent={intent}>
          <MessageBarBody>{body}</MessageBarBody>
        </MessageBar>
      </div>
      <Toaster toasterId={toasterId} />
    </Field>
  );
}

export function LayoutDirectiveField({
  control,
  directive,
  fieldLabel,
  path,
  onValueChange,
}: LayoutDirectiveFieldProps) {
  const styles = useStyles();

  switch (control) {
    case "tabs": {
      const selected = directiveString(directive.value, "tab1");
      const tabs = parseTabItems(directive.items);
      const activeTab =
        tabs.find((tab) => tab.value === selected) ?? tabs[0];

      return (
        <Field className={styles.field} label={fieldLabel}>
          <TabList
            selectedValue={activeTab?.value}
            onTabSelect={(_, data) => {
              if (typeof data.value === "string") {
                onValueChange(data.value);
              }
            }}
          >
            {tabs.map((tab) => (
              <Tab key={tab.value} value={tab.value}>
                {tab.label}
              </Tab>
            ))}
          </TabList>
          {activeTab ? (
            <div className={styles.tabPanel}>
              <SchemaRenderer
                value={activeTab.content}
                path={[
                  ...path,
                  "items",
                  tabs.findIndex((tab) => tab.value === activeTab.value),
                  "content",
                ]}
                depth={0}
              />
            </div>
          ) : null}
        </Field>
      );
    }

    case "nav": {
      const selected = directiveString(directive.value);
      const items = parseNavItems(directive.items);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Nav
            selectedValue={selected}
            onNavItemSelect={(_, data) => {
              if (typeof data.value === "string") {
                onValueChange(data.value);
              }
            }}
          >
            {items.map((item) => (
              <NavItem key={item.value} value={item.value}>
                {item.label}
              </NavItem>
            ))}
          </Nav>
        </Field>
      );
    }

    case "breadcrumb": {
      const items = parseBreadcrumbItems(directive.items);
      const current = directiveString(directive.value);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Breadcrumb aria-label={fieldLabel || "Breadcrumb"}>
            {items.map((item, index) => (
              <Fragment key={item.value}>
                {index > 0 ? <BreadcrumbDivider /> : null}
                <BreadcrumbItem>
                  <BreadcrumbButton
                    current={item.value === current || index === items.length - 1}
                    onClick={() => onValueChange(item.value)}
                  >
                    {item.label}
                  </BreadcrumbButton>
                </BreadcrumbItem>
              </Fragment>
            ))}
          </Breadcrumb>
        </Field>
      );
    }

    case "menu": {
      const selected = directiveString(directive.value);
      const items = parseMenuItems(directive.items);
      const triggerLabel = directiveString(directive.triggerLabel, "Actions");
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Menu>
            <MenuTrigger disableButtonEnhancement>
              <Button appearance="outline">{triggerLabel}</Button>
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                {items.map((item) => (
                  <MenuItem key={item} onClick={() => onValueChange(item)}>
                    {item}
                  </MenuItem>
                ))}
              </MenuList>
            </MenuPopover>
          </Menu>
          {selected ? (
            <Text block style={{ marginTop: "8px" }}>
              Selected: {selected}
            </Text>
          ) : null}
        </Field>
      );
    }

    case "toolbar": {
      const selected = directiveString(directive.value);
      const items = parseToolbarItems(directive.items);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Toolbar aria-label={fieldLabel || "Toolbar"}>
            {items.map((item) => (
              <ToolbarButton
                key={item.value}
                appearance={selected === item.value ? "primary" : "subtle"}
                aria-label={item.label}
                onClick={() => onValueChange(item.value)}
              >
                {item.label}
              </ToolbarButton>
            ))}
            <ToolbarDivider />
            <ToolbarButton aria-label="More">More</ToolbarButton>
          </Toolbar>
        </Field>
      );
    }

    case "button": {
      const clicks = directiveNumber(directive.value, 0);
      const buttonLabel = directiveString(
        directive.label,
        fieldLabel || "Button",
      );
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Button appearance="primary" onClick={() => onValueChange(clicks + 1)}>
            {buttonLabel} ({clicks})
          </Button>
        </Field>
      );
    }

    case "splitbutton": {
      const selected = directiveString(directive.value, "primary");
      const buttonLabel = directiveString(directive.label, "Save");
      const options = parseMenuItems(directive.options);
      const menuOptions =
        options.length > 0 ? options : [buttonLabel, `${buttonLabel} as draft`];
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Menu>
            <MenuTrigger disableButtonEnhancement>
              {(triggerProps) => (
                <SplitButton
                  menuButton={triggerProps}
                  primaryActionButton={{
                    onClick: () => onValueChange(selected || buttonLabel),
                  }}
                >
                  {buttonLabel}
                </SplitButton>
              )}
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                {menuOptions.map((item) => (
                  <MenuItem key={item} onClick={() => onValueChange(item)}>
                    {item}
                  </MenuItem>
                ))}
              </MenuList>
            </MenuPopover>
          </Menu>
        </Field>
      );
    }

    case "link": {
      const href = directiveString(directive.value, "#");
      const linkLabel = directiveString(directive.label, href);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Link href={href} target="_blank" rel="noopener noreferrer">
            {linkLabel}
          </Link>
        </Field>
      );
    }

    case "divider":
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Divider />
        </Field>
      );

    case "messagebar": {
      const message = directiveString(directive.value, "Message");
      const intentRaw = directiveString(directive.intent);
      const intent =
        intentRaw === "success" ||
        intentRaw === "warning" ||
        intentRaw === "error" ||
        intentRaw === "info"
          ? intentRaw
          : "info";
      return (
        <Field className={styles.field} label={fieldLabel}>
          <MessageBar intent={intent}>
            <MessageBarBody>{message}</MessageBarBody>
          </MessageBar>
        </Field>
      );
    }

    case "table": {
      const columns = parseTableColumns(directive.columns);
      const rows = parseTableRows(directive.rows);
      const columnLabels =
        columns.length > 0
          ? columns.map((col) => col.label)
          : rows[0]?.map((_, index) => `Column ${index + 1}`) ?? [];

      return (
        <Field className={styles.field} label={fieldLabel}>
          <div className={styles.tableWrap}>
            <Table aria-label={fieldLabel || "Table"}>
              <TableHeader>
                <TableRow>
                  {columnLabels.map((label) => (
                    <TableHeaderCell key={label}>{label}</TableHeaderCell>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <TableCell key={`${rowIndex}-${cellIndex}`}>{cell}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Field>
      );
    }

    case "datagrid":
      return (
        <DataGridField
          directive={directive}
          fieldLabel={fieldLabel}
          onValueChange={onValueChange}
        />
      );

    case "tree": {
      const items = parseTreeItems(directive.items);
      const selected = directiveString(directive.value);
      const openItems = directiveStringArray(directive.openItems);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Tree
            className={styles.treeRoot}
            aria-label={fieldLabel || "Tree"}
            selectionMode="single"
            defaultOpenItems={openItems.length > 0 ? openItems : undefined}
            checkedItems={selected ? [selected] : []}
            onCheckedChange={(_, data) => {
              if (typeof data.value === "string") {
                onValueChange(data.value);
              }
            }}
          >
            {renderTreeNodes(items)}
          </Tree>
        </Field>
      );
    }

    case "dialog": {
      const open = directiveBoolean(directive.value, false);
      const title = directiveString(directive.title, "Dialog");
      const body = directiveString(directive.body, "Dialog content");
      const triggerLabel = directiveString(directive.triggerLabel, "Open dialog");
      const confirmLabel = directiveString(directive.confirmLabel, "Close");
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Dialog
            open={open}
            onOpenChange={(_, data) => onValueChange(data.open)}
          >
            <DialogTrigger disableButtonEnhancement>
              <Button appearance="outline">{triggerLabel}</Button>
            </DialogTrigger>
            <DialogSurface>
              <DialogBody>
                <DialogTitle>{title}</DialogTitle>
                <DialogContent>{body}</DialogContent>
                <DialogActions>
                  <Button
                    appearance="primary"
                    onClick={() => onValueChange(false)}
                  >
                    {confirmLabel}
                  </Button>
                </DialogActions>
              </DialogBody>
            </DialogSurface>
          </Dialog>
        </Field>
      );
    }

    case "drawer": {
      const open = directiveBoolean(directive.value, false);
      const title = directiveString(directive.title, "Drawer");
      const body = directiveString(directive.body, "Drawer content");
      const triggerLabel = directiveString(directive.triggerLabel, "Open drawer");
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Button appearance="outline" onClick={() => onValueChange(true)}>
            {triggerLabel}
          </Button>
          <Drawer
            open={open}
            onOpenChange={(_, data) => onValueChange(data.open)}
            position={directiveString(directive.position) === "start" ? "start" : "end"}
          >
            <DrawerHeader>
              <DrawerHeaderTitle>{title}</DrawerHeaderTitle>
            </DrawerHeader>
            <DrawerBody>{body}</DrawerBody>
          </Drawer>
        </Field>
      );
    }

    case "toast":
      return <ToastField directive={directive} fieldLabel={fieldLabel} />;

    case "skeleton": {
      const rows = directiveNumber(directive.rows, 3);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Skeleton aria-label={fieldLabel || "Loading placeholder"}>
            {Array.from({ length: rows }, (_, index) => (
              <SkeletonItem key={index} size={index === 0 ? 24 : 16} />
            ))}
          </Skeleton>
        </Field>
      );
    }

    default:
      return null;
  }
}

export const LAYOUT_UI_CONTROLS = new Set<UiDirective["$ui"]>([
  "tabs",
  "nav",
  "breadcrumb",
  "menu",
  "toolbar",
  "button",
  "splitbutton",
  "link",
  "divider",
  "messagebar",
  "table",
  "datagrid",
  "tree",
  "dialog",
  "drawer",
  "toast",
  "skeleton",
]);
