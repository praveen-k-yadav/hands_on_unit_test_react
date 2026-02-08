import { fireEvent, render, screen } from "@testing-library/react"
import App from "./App"
import renderer from "react-test-renderer"
import Users from "./Users"


test("Test of case sensitive text on screen and Image",()=>{
  render(<App/>);
  const text = screen.getByText("First React Test case");
  const title= screen.getByTitle("Placeholder Image");
  expect(text).toBeInTheDocument();
  expect(title).toBeInTheDocument();
})

test("Test of case insensitive text on screen",()=>{
  render(<App/>);
  const text = screen.getByText(/First React Test Case/i);
  expect(text).toBeInTheDocument();
})

test("Testing input box",()=>{
  render(<App/>)
  const checkInputBox= screen.getByRole("textbox")
  const checkInputBoxPlaceholder= screen.getByPlaceholderText("Enter User Name")
  expect(checkInputBox).toBeInTheDocument();
  expect(checkInputBoxPlaceholder).toBeInTheDocument();
  expect(checkInputBox).toHaveAttribute("name","username");
  expect(checkInputBox).toHaveAttribute("id","userId");
  expect(checkInputBox).toHaveAttribute("value","praveen");
})

describe("Group UI Test Cases",()=>{
  test("test case 1",()=>{
  render(<App/>)
  const checkInputBox= screen.getByRole("textbox")
  expect(checkInputBox).toBeInTheDocument();
  })

  test("test case 2",()=>{
  render(<App/>)
  const checkInputBoxPlaceholder= screen.getByPlaceholderText("Enter User Name")
  expect(checkInputBoxPlaceholder).toBeInTheDocument();
  })
})

describe("Group UI Test Cases 2",()=>{
  test("test case 3",()=>{
  render(<App/>)
  const checkInputBox= screen.getByRole("textbox")
  expect(checkInputBox).toBeInTheDocument();
  })

  test("test case 4",()=>{
  render(<App/>)
  const checkInputBoxPlaceholder= screen.getByPlaceholderText("Enter User Name")
  expect(checkInputBoxPlaceholder).toBeInTheDocument();
  })

  describe("inner desribe ",()=>{
  test("test case 4",()=>{
  render(<App/>)
  const checkInputBoxPlaceholder= screen.getByPlaceholderText("Enter User Name")
  expect(checkInputBoxPlaceholder).toBeInTheDocument();
  })
  })
})

test("On Change Event Testing",()=>{
  render(<App/>)
  const inputBox= screen.getByRole("textbox")
  fireEvent.change(inputBox,{target:{value:'a'}});
  expect(inputBox.value).toBe("atest");
})
beforeAll(()=>{
  console.log("*** Before All Hook ***");
  
})

beforeEach(()=>{
  console.log("*** Before Each Hook ");
  
})

test("On Click Event Testing 1",()=>{
  console.log("1");
  
  render(<App/>)
  const btn= screen.getByRole("button")
  fireEvent.click(btn);
  expect(screen.getByText("Updated Data")).toBeInTheDocument();
})

test("On Click Event Testing 2",()=>{
  console.log("2");
  
  render(<App/>)
  const btn= screen.getByRole("button")
  fireEvent.click(btn);
  expect(screen.getByText("Updated Data")).toBeInTheDocument();
})

afterAll(()=>{
  console.log("________afterall____");
  
})

afterEach(()=>{
  console.log("______aftereach______");
  
})

test("snapshot testing",()=>{
  const container= render(<App/>)
  //To create snapshot of App Component
  expect(container).toMatchSnapshot();
})

test("class component method testing",()=>{
  const componentData= renderer.create(<Users/>).getInstance();
  expect(componentData.getUserList()).toMatch("user List")
})

test("test for method in functional component",()=>{
    render(<App/>)
    const btn= screen.getByTestId("btn1")
    fireEvent.click(btn)
    expect(screen.getByText("hello")).toBeInTheDocument();
})